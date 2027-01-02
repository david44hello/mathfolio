/* MathFolio — Zero-Framework Client-Side Interactivity
 * Copyright (C) Dave Goel 2026--now
 * Features: instant search, mirror/subject/version filters, sort, URL sync,
 * expandable abstracts, Copy Master URL, Copy BibTeX, static .bib download,
 * and Master ID jump normalization.
 */

(function () {
  "use strict";

  /* ─── Clipboard Helper ───────────────────────────────────────────────── */

  function copyText(text, button) {
    if (!text) return;
    var original = button.getAttribute("data-orig-label") || button.textContent;
    button.setAttribute("data-orig-label", original);

    function markCopied() {
      button.textContent = "Copied!";
      button.classList.add("btn-copied");
      window.clearTimeout(button._copyTimer);
      button._copyTimer = window.setTimeout(function () {
        button.textContent = original;
        button.classList.remove("btn-copied");
      }, 1800);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(markCopied).catch(function () {
        fallbackCopy(text, markCopied);
      });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      if (document.execCommand("copy")) onSuccess();
    } catch (_err) {
      /* ignore */
    }
    document.body.removeChild(ta);
  }

  function initCopyAndDownloadButtons() {
    document.querySelectorAll("[data-copy-text]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyText(btn.getAttribute("data-copy-text"), btn);
      });
    });

    document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-copy-target");
        var el = document.getElementById(targetId);
        if (el) copyText(el.textContent, btn);
      });
    });

    document.querySelectorAll("[data-download-bib]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-download-bib");
        var filename = btn.getAttribute("data-bib-filename") || "citation.bib";
        var el = document.getElementById(targetId);
        if (!el) return;
        var blob = new Blob([el.textContent + "\n"], { type: "application/x-bibtex;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      });
    });
  }

  /* ─── Master ID Normalization & Quick Jump (Index Page) ──────────────── */

  function normalizeMasterId(raw) {
    var letters = String(raw || "").toUpperCase().replace(/[^A-Z]/g, "");
    if (letters.length !== 10) return null;
    return letters.slice(0, 5) + "." + letters.slice(5, 10);
  }

  function initMasterIdJump() {
    var form = document.getElementById("master-id-jump-form");
    if (!form) return;
    var input = document.getElementById("master-id-jump-input");
    var msg = document.getElementById("master-id-jump-msg");
    var rootPrefix = form.getAttribute("data-root") || "";

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var normalized = normalizeMasterId(input.value);
      if (!normalized) {
        if (msg) msg.textContent = "Enter a 10-letter Master ID (format: ABCDE.FGHIJ).";
        input.focus();
        return;
      }
      if (msg) msg.textContent = "";
      window.location.href = rootPrefix + normalized + "/";
    });
  }

  /* ─── Expandable Abstracts ───────────────────────────────────────────── */

  function initAbstractToggles() {
    document.querySelectorAll(".record-abstract-wrap").forEach(function (wrap) {
      var p = wrap.querySelector(".record-abstract");
      var btn = wrap.querySelector(".abstract-toggle");
      if (!p || !btn) return;
      if (p.textContent.trim().length < 230) {
        btn.hidden = true;
        return;
      }
      btn.addEventListener("click", function () {
        var expanded = p.classList.toggle("is-expanded");
        btn.textContent = expanded ? "Show less" : "Show full abstract";
        btn.setAttribute("aria-expanded", expanded ? "true" : "false");
      });
    });
  }

  /* ─── User Compendium Search, Filter, Sort & Pagination ──────────────── */

  function buildPageList(current, total) {
    if (total <= 7) {
      var simple = [];
      for (var i = 1; i <= total; i++) simple.push(i);
      return simple;
    }
    var pages = [1];
    var start = Math.max(2, current - 1);
    var end = Math.min(total - 1, current + 1);
    if (current <= 3) { start = 2; end = 4; }
    if (current >= total - 2) { start = total - 3; end = total - 1; }
    if (start > 2) pages.push("…");
    for (var j = start; j <= end; j++) pages.push(j);
    if (end < total - 1) pages.push("…");
    pages.push(total);
    return pages;
  }

  /* ─── Private Owner Stats Mode (?stats=1 or triple-click wordmark -> localStorage only) ─ */

  function isOwnerStatsUnlocked() {
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get("stats") === "reset") {
        window.localStorage.removeItem("mp_owner_stats");
        window.localStorage.removeItem("mp_owner_stats_unlocked");
        return false;
      }
      if (params.get("stats") === "1") {
        window.localStorage.setItem("mp_owner_stats_unlocked", "1");
        window.localStorage.setItem("mp_owner_stats", "1");
      } else if (params.get("stats") === "0") {
        window.localStorage.setItem("mp_owner_stats_unlocked", "1");
        window.localStorage.setItem("mp_owner_stats", "0");
      }
      return window.localStorage.getItem("mp_owner_stats_unlocked") === "1" ||
             window.localStorage.getItem("mp_owner_stats") === "1";
    } catch (e) {
      return false;
    }
  }

  function isOwnerStatsEnabled() {
    try {
      isOwnerStatsUnlocked();
      return window.localStorage.getItem("mp_owner_stats") === "1";
    } catch (e) {
      return false;
    }
  }

  function toggleOwnerStats() {
    try {
      var next = isOwnerStatsEnabled() ? "0" : "1";
      window.localStorage.setItem("mp_owner_stats_unlocked", "1");
      window.localStorage.setItem("mp_owner_stats", next);
      var url = new URL(window.location.href);
      url.searchParams.delete("stats");
      window.location.href = url.toString();
    } catch (e) {}
  }

  function initOwnerStatsToggleTriggers() {
    // 1. Stealth trigger on non-link elements present on every page: triple-click the page title (h1) or footer bar
    document.querySelectorAll(".page-hero h1, .site-footer").forEach(function (el) {
      el.addEventListener("click", function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest("a, button")) return;
        if (ev.detail >= 3) {
          ev.preventDefault();
          toggleOwnerStats();
        }
      });
    });
    // 2. Once unlocked on Dave's browser ONLY, show a tiny discreet 1-click toggle in the footer
    if (isOwnerStatsUnlocked()) {
      var footerInner = document.querySelector(".site-footer-inner");
      if (footerInner && !document.getElementById("owner-stats-footer-toggle")) {
        var on = isOwnerStatsEnabled();
        var btn = document.createElement("button");
        btn.id = "owner-stats-footer-toggle";
        btn.type = "button";
        btn.textContent = on ? "Counts: On" : "Counts: Off";
        btn.title = "Private to this browser only (localStorage)";
        btn.style.cssText = "margin-left:10px;padding:2px 8px;border-radius:4px;border:1px solid var(--line-strong);background:var(--paper);color:var(--muted);font-family:var(--font-mono);font-size:11px;cursor:pointer;";
        btn.addEventListener("click", toggleOwnerStats);
        var lastSpan = footerInner.querySelector("span:last-child");
        if (lastSpan) lastSpan.appendChild(btn);
        else footerInner.appendChild(btn);
      }
    }
  }

  function initOwnerStatsOverlay() {
    initOwnerStatsToggleTriggers();
    if (!isOwnerStatsEnabled()) return;
    var slots = document.querySelectorAll("[data-owner-stats-handle]");
    if (!slots.length) return;
    fetch("/owner_stats.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (statsMap) {
        if (!statsMap) return;
        slots.forEach(function (el) {
          var handle = el.getAttribute("data-owner-stats-handle");
          var s = statsMap[handle];
          if (!s) return;
          var target = el.classList.contains("owner-stats-slot") ? el : el.querySelector(".owner-stats-slot");
          if (!target) return;
          var parts = [
            "<strong>" + s.works + "</strong> works",
            "<strong>" + s.zenodo + "</strong> Zenodo",
            "<strong>" + s.github + "</strong> GitHub",
            "<strong>" + s.hexagon + "</strong> Hexagon",
            "<strong>" + s.lean_full + "</strong> Full Lean",
            "<strong>" + s.lean_partial + "</strong> Partial Lean",
            "<strong>" + s.blog_posts + "</strong> Lean Blog"
          ];
          target.hidden = false;
          target.style.cssText = "display:inline-flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px;padding:6px 10px;border-radius:6px;background:var(--navy-pale);border:1px dashed var(--navy-line);font-family:var(--font-mono);font-size:11.5px;color:var(--navy);";
          target.innerHTML = parts.map(function (p) { return '<span>' + p + '</span>'; }).join('<span aria-hidden="true">·</span>') +
            ' <button type="button" id="owner-stats-hide-inline" style="margin-left:6px;padding:0 4px;border:0;background:none;text-decoration:underline;font-weight:700;color:var(--crimson);cursor:pointer;font-family:inherit;font-size:inherit;">Hide</button>';
          var hideBtn = target.querySelector("#owner-stats-hide-inline");
          if (hideBtn) hideBtn.addEventListener("click", toggleOwnerStats);
        });
      })
      .catch(function () {});
  }

  function initCompendiumFilters() {
    var list = document.getElementById("record-list");
    if (!list) return;

    var rows = Array.prototype.slice.call(list.querySelectorAll(".record-row"));
    var controlsEl = document.getElementById("compendium-controls");
    var searchInput = document.getElementById("compendium-search");
    var subjectSelect = document.getElementById("subject-filter");
    var sortSelect = document.getElementById("sort-select");
    var countEl = document.getElementById("result-count");
    var resetBtn = document.getElementById("reset-filters");
    var emptyEl = document.getElementById("empty-state");
    var pagTop = document.getElementById("pagination-top");
    var pagBottom = document.getElementById("pagination-bottom");
    var chips = Array.prototype.slice.call(document.querySelectorAll(".chip-btn[data-filter]"));

    var DEFAULT_PER_PAGE = 100;
    var state = {
      q: "",
      subject: "",
      filter: "all",
      sort: "newest",
      page: 1,
      per: DEFAULT_PER_PAGE
    };

    // Hydrate from URL params (supports deep-linking & shareable page URLs)
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get("q")) state.q = params.get("q");
      if (params.get("subject")) state.subject = params.get("subject");
      if (params.get("filter")) state.filter = params.get("filter");
      if (params.get("sort")) state.sort = params.get("sort");
      var rawPer = (params.get("per") || "").toLowerCase();
      if (rawPer === "all") {
        state.per = 0;
      } else if (rawPer === "50" || rawPer === "100") {
        state.per = parseInt(rawPer, 10);
      }
      var rawPage = parseInt(params.get("page") || "1", 10);
      if (!isNaN(rawPage) && rawPage >= 1) state.page = rawPage;
    } catch (_err) {
      /* ignore */
    }

    if (searchInput && state.q) searchInput.value = state.q;
    if (subjectSelect && state.subject) subjectSelect.value = state.subject;
    if (sortSelect && state.sort) sortSelect.value = state.sort;

    function syncChipUI() {
      chips.forEach(function (chip) {
        var active = chip.getAttribute("data-filter") === state.filter;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", active ? "true" : "false");
      });
    }

    function syncURL() {
      if (!window.history || !window.history.replaceState) return;
      var params = new URLSearchParams();
      if (state.q.trim()) params.set("q", state.q.trim());
      if (state.subject) params.set("subject", state.subject);
      if (state.filter && state.filter !== "all") params.set("filter", state.filter);
      if (state.sort && state.sort !== "newest") params.set("sort", state.sort);
      if (state.per === 0) {
        params.set("per", "all");
      } else if (state.per !== DEFAULT_PER_PAGE) {
        params.set("per", String(state.per));
      }
      if (state.page > 1 && state.per !== 0) {
        params.set("page", String(state.page));
      }
      var qs = params.toString();
      var nextUrl = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
      window.history.replaceState(null, "", nextUrl);
    }

    function matchesFilter(row, filterKey) {
      if (!filterKey || filterKey === "all") return true;
      var mirrors = (row.getAttribute("data-mirrors") || "").split(",");
      var versions = parseInt(row.getAttribute("data-versions") || "1", 10);
      if (filterKey === "multi") return versions >= 2;
      if (filterKey === "no-hexagon") return mirrors.indexOf("hexagon-live") === -1;
      return mirrors.indexOf(filterKey) !== -1;
    }

    function sortRows() {
      rows.sort(function (a, b) {
        if (state.sort === "oldest") {
          return (a.getAttribute("data-date") || "").localeCompare(b.getAttribute("data-date") || "");
        }
        if (state.sort === "versions") {
          var dv = parseInt(b.getAttribute("data-versions") || "1", 10) - parseInt(a.getAttribute("data-versions") || "1", 10);
          if (dv !== 0) return dv;
          return (b.getAttribute("data-date") || "").localeCompare(a.getAttribute("data-date") || "");
        }
        if (state.sort === "title") {
          return (a.getAttribute("data-title") || "").localeCompare(b.getAttribute("data-title") || "");
        }
        // Default: newest first, tie-break by title
        var dd = (b.getAttribute("data-date") || "").localeCompare(a.getAttribute("data-date") || "");
        if (dd !== 0) return dd;
        return (a.getAttribute("data-title") || "").localeCompare(b.getAttribute("data-title") || "");
      });

      var frag = document.createDocumentFragment();
      rows.forEach(function (r) { frag.appendChild(r); });
      if (emptyEl) frag.appendChild(emptyEl);
      list.appendChild(frag);
    }

    function goToPage(nextPage, shouldScroll) {
      state.page = nextPage;
      apply();
      if (shouldScroll && controlsEl && controlsEl.scrollIntoView) {
        controlsEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    function renderPaginationBar(container, matchedTotal, startIdx, endIdx, totalPages, isFiltered) {
      if (!container) return;
      if (matchedTotal === 0 || (matchedTotal <= 50 && state.per === DEFAULT_PER_PAGE)) {
        container.hidden = true;
        container.innerHTML = "";
        return;
      }

      container.hidden = false;
      container.innerHTML = "";

      var info = document.createElement("span");
      info.className = "pagination-info";
      if (isOwnerStatsEnabled()) {
        var noun = matchedTotal === 1 ? "work" : "works";
        if (isFiltered) {
          info.textContent = "Showing " + (startIdx + 1) + "–" + endIdx + " of " + matchedTotal + " matching " + noun;
        } else {
          info.textContent = "Showing " + (startIdx + 1) + "–" + endIdx + " of " + matchedTotal + " " + noun;
        }
      } else {
        info.textContent = isFiltered ? "Filtered results · Page " + state.page : "Page " + state.page;
      }
      container.appendChild(info);

      var controls = document.createElement("div");
      controls.className = "pagination-controls";

      if (totalPages > 1) {
        var prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "page-btn";
        prevBtn.textContent = "← Prev";
        prevBtn.disabled = state.page <= 1;
        prevBtn.addEventListener("click", function () {
          if (state.page > 1) goToPage(state.page - 1, true);
        });
        controls.appendChild(prevBtn);

        buildPageList(state.page, totalPages).forEach(function (item) {
          if (item === "…") {
            var ell = document.createElement("span");
            ell.className = "page-ellipsis";
            ell.setAttribute("aria-hidden", "true");
            ell.textContent = "…";
            controls.appendChild(ell);
            return;
          }
          var pBtn = document.createElement("button");
          pBtn.type = "button";
          pBtn.className = "page-btn" + (item === state.page ? " is-current" : "");
          pBtn.textContent = String(item);
          if (item === state.page) {
            pBtn.setAttribute("aria-current", "page");
          } else {
            pBtn.setAttribute("aria-label", "Page " + item);
            pBtn.addEventListener("click", function () { goToPage(item, true); });
          }
          controls.appendChild(pBtn);
        });

        var nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "page-btn";
        nextBtn.textContent = "Next →";
        nextBtn.disabled = state.page >= totalPages;
        nextBtn.addEventListener("click", function () {
          if (state.page < totalPages) goToPage(state.page + 1, true);
        });
        controls.appendChild(nextBtn);
      }

      container.appendChild(controls);

      var perWrap = document.createElement("label");
      perWrap.className = "per-page-wrap";
      var perText = document.createElement("span");
      perText.textContent = "Per page";
      var perSel = document.createElement("select");
      perSel.className = "per-page-select";
      perSel.setAttribute("aria-label", "Works per page");
      [
        { val: "50", label: "50" },
        { val: "100", label: "100" },
        { val: "all", label: "All" }
      ].forEach(function (optCfg) {
        var opt = document.createElement("option");
        opt.value = optCfg.val;
        opt.textContent = optCfg.label;
        if ((optCfg.val === "all" && state.per === 0) || String(state.per) === optCfg.val) {
          opt.selected = true;
        }
        perSel.appendChild(opt);
      });
      perSel.addEventListener("change", function () {
        state.per = perSel.value === "all" ? 0 : parseInt(perSel.value, 10);
        state.page = 1;
        apply();
      });
      perWrap.appendChild(perText);
      perWrap.appendChild(perSel);
      container.appendChild(perWrap);
    }

    function apply() {
      var tokens = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
      var subj = state.subject.toLowerCase();
      var isFiltered = Boolean(tokens.length || subj || state.filter !== "all");
      var matched = [];

      rows.forEach(function (row) {
        var hay = row.getAttribute("data-search") || "";
        var okSearch = true;
        for (var i = 0; i < tokens.length; i++) {
          if (hay.indexOf(tokens[i]) === -1) {
            okSearch = false;
            break;
          }
        }
        var okSubj = true;
        if (subj) {
          var rowSubjs = (row.getAttribute("data-subjects") || "").toLowerCase().split(",");
          okSubj = rowSubjs.indexOf(subj) !== -1;
        }
        var okFilter = matchesFilter(row, state.filter);
        if (okSearch && okSubj && okFilter) {
          matched.push(row);
        } else {
          row.hidden = true;
        }
      });

      var matchedTotal = matched.length;
      var pageSize = state.per === 0 ? Math.max(matchedTotal, 1) : state.per;
      var totalPages = Math.max(1, Math.ceil(matchedTotal / pageSize));
      if (state.page > totalPages) state.page = totalPages;
      if (state.page < 1) state.page = 1;

      var startIdx = (state.page - 1) * pageSize;
      var endIdx = Math.min(startIdx + pageSize, matchedTotal);

      for (var k = 0; k < matchedTotal; k++) {
        matched[k].hidden = !(k >= startIdx && k < endIdx);
      }

      if (countEl) {
        if (isOwnerStatsEnabled()) {
          var noun = matchedTotal === 1 ? "work" : "works";
          if (matchedTotal === 0) {
            countEl.textContent = "Showing 0 of " + rows.length + " works";
          } else if (isFiltered) {
            countEl.textContent = "Showing " + (startIdx + 1) + "–" + endIdx + " of " + matchedTotal + " matching " + noun;
          } else {
            countEl.textContent = "Showing " + (startIdx + 1) + "–" + endIdx + " of " + matchedTotal + " " + noun;
          }
        } else {
          if (matchedTotal === 0) {
            countEl.textContent = "No matching works";
          } else if (isFiltered) {
            countEl.textContent = "Filtered results";
          } else {
            countEl.textContent = "Browse papers";
          }
        }
      }
      if (emptyEl) {
        emptyEl.hidden = matchedTotal > 0;
      }
      if (resetBtn) {
        var hasActive = Boolean(state.q.trim() || state.subject || state.filter !== "all" || state.sort !== "newest");
        resetBtn.hidden = !hasActive;
      }

      renderPaginationBar(pagTop, matchedTotal, startIdx, endIdx, totalPages, isFiltered);
      renderPaginationBar(pagBottom, matchedTotal, startIdx, endIdx, totalPages, isFiltered);
      syncChipUI();
      syncURL();
    }

    var debounceTimer = null;
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.q = searchInput.value;
        state.page = 1;
        window.clearTimeout(debounceTimer);
        debounceTimer = window.setTimeout(apply, 90);
      });
    }

    if (subjectSelect) {
      subjectSelect.addEventListener("change", function () {
        state.subject = subjectSelect.value;
        state.page = 1;
        apply();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        state.page = 1;
        sortRows();
        apply();
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        state.filter = chip.getAttribute("data-filter") || "all";
        state.page = 1;
        apply();
      });
    });

    function resetAll() {
      state.q = "";
      state.subject = "";
      state.filter = "all";
      state.sort = "newest";
      state.page = 1;
      if (searchInput) searchInput.value = "";
      if (subjectSelect) subjectSelect.value = "";
      if (sortSelect) sortSelect.value = "newest";
      sortRows();
      apply();
    }

    if (resetBtn) resetBtn.addEventListener("click", resetAll);
    var emptyResetBtn = document.getElementById("empty-reset-btn");
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAll);

    // Keyboard shortcut: "/" focuses search, Escape clears when focused
    document.addEventListener("keydown", function (ev) {
      if (!searchInput) return;
      var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : "";
      if (ev.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select") {
        ev.preventDefault();
        searchInput.focus();
      } else if (ev.key === "Escape" && document.activeElement === searchInput) {
        if (searchInput.value) {
          searchInput.value = "";
          state.q = "";
          state.page = 1;
          apply();
        } else {
          searchInput.blur();
        }
      }
    });

    sortRows();
    apply();
  }

  /* ─── Inline PDF Preview Toggles (Lazy-Loaded, Multi-Version) ────────── */

  function initPdfPreviewToggle() {
    document.querySelectorAll("[data-pdf-toggle]").forEach(function (btn) {
      var targetId = btn.getAttribute("data-pdf-target");
      var panel = targetId ? document.getElementById(targetId) : null;
      var frame = panel ? panel.querySelector("iframe") : null;
      if (!panel || !frame) return;

      var pdfSrc = btn.getAttribute("data-pdf-src") || "";
      btn.addEventListener("click", function () {
        var willShow = panel.hidden;
        if (willShow && !frame.getAttribute("src") && pdfSrc) {
          frame.setAttribute("src", pdfSrc);
        }
        panel.hidden = !willShow;
        btn.setAttribute("aria-expanded", willShow ? "true" : "false");
        btn.textContent = willShow ? "Hide Preview" : "Preview PDF";
      });
    });
  }

  /* ─── Lean Proofs Blog Search & Source Filters ───────────────────────── */

  function initLeanBlogFilters() {
    var list = document.getElementById("lean-post-list");
    if (!list) return;
    var cards = Array.prototype.slice.call(list.querySelectorAll(".lean-post-card"));
    var searchInput = document.getElementById("lean-blog-search");
    var chipBtns = Array.prototype.slice.call(document.querySelectorAll("#lean-blog-controls .chip-btn"));
    var countEl = document.getElementById("lean-result-count");
    var emptyEl = document.getElementById("lean-empty-state");
    var resetBtn = document.getElementById("lean-reset-btn");
    var activeSource = "all";

    function syncBlogUrlParam() {
      if (!window.history || !window.history.replaceState) return;
      try {
        var url = new URL(window.location.href);
        if (activeSource === "highlights") {
          url.searchParams.set("view", "highlights");
        } else {
          url.searchParams.delete("view");
        }
        window.history.replaceState(null, "", url.pathname + url.search + (activeSource === "highlights" ? "" : url.hash));
      } catch (e) {}
    }

    function applyBlogFilters() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var shown = 0;
      cards.forEach(function (card) {
        var src = card.getAttribute("data-source") || "ours";
        var isHi = card.getAttribute("data-highlight") === "1";
        var hay = card.getAttribute("data-search") || "";
        var okSrc =
          activeSource === "all" ||
          (activeSource === "highlights" ? isHi : src === activeSource);
        var okQ = !q || hay.indexOf(q) !== -1;
        var visible = okSrc && okQ;
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      if (countEl) {
        if (isOwnerStatsEnabled()) {
          countEl.textContent = "Showing " + shown + " of " + cards.length + (cards.length === 1 ? " post" : " posts");
        } else if (shown === 0) {
          countEl.textContent = "No matching announcements";
        } else if (activeSource === "highlights" && !q) {
          countEl.textContent = "Highlighted proofs";
        } else if (q || activeSource !== "all") {
          countEl.textContent = "Filtered announcements";
        } else {
          countEl.textContent = "Latest announcements";
        }
      }
      if (emptyEl) emptyEl.hidden = shown !== 0;
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyBlogFilters);
    }
    chipBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeSource = btn.getAttribute("data-source-filter") || "all";
        chipBtns.forEach(function (b) {
          var isAct = b === btn;
          b.classList.toggle("is-active", isAct);
          b.setAttribute("aria-pressed", isAct ? "true" : "false");
        });
        syncBlogUrlParam();
        applyBlogFilters();
      });
    });
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeSource = "all";
        if (searchInput) searchInput.value = "";
        chipBtns.forEach(function (b) {
          var isAll = b.getAttribute("data-source-filter") === "all";
          b.classList.toggle("is-active", isAll);
          b.setAttribute("aria-pressed", isAll ? "true" : "false");
        });
        syncBlogUrlParam();
        applyBlogFilters();
      });
    }
    try {
      var initView = new URLSearchParams(window.location.search).get("view");
      if (initView === "highlights" || window.location.hash === "#highlights") {
        var hiBtn = chipBtns.find(function (b) { return b.getAttribute("data-source-filter") === "highlights"; });
        if (hiBtn) {
          activeSource = "highlights";
          chipBtns.forEach(function (b) {
            var isAct = b === hiBtn;
            b.classList.toggle("is-active", isAct);
            b.setAttribute("aria-pressed", isAct ? "true" : "false");
          });
          applyBlogFilters();
        }
      }
    } catch (e) {}
    document.addEventListener("keydown", function (ev) {
      if (!searchInput) return;
      var tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : "";
      if (ev.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select") {
        ev.preventDefault();
        searchInput.focus();
      }
    });
  }

  /* ─── Boot ───────────────────────────────────────────────────────────── */

  document.addEventListener("DOMContentLoaded", function () {
    initCopyAndDownloadButtons();
    initMasterIdJump();
    initAbstractToggles();
    initPdfPreviewToggle();
    initOwnerStatsOverlay();
    initCompendiumFilters();
    initLeanBlogFilters();
  });
})();
