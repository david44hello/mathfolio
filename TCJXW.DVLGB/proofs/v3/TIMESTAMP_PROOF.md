# Cryptographic Timestamp Proof — paper_elastic_minimizers_euler_lagrange (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_elastic_minimizers_euler_lagrange (v3)`
- **Proof Package Generated:** `2026-12-29 02:35:36 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e6c664901e07cf1acc1815404c97f4c2962d79ac0a78c3e190479e1eafdeeeb3`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 02:35:30 UTC** (signed by DigiCert, serial `0xAB5C00A635AAF5DD3E297E1386C1F5C5`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 02:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `elastic_minimizers_euler_lagrange_v3.pdf` | 634,076 | `12bde6318739f98271e1471fc7226480729f8db9fb93ba6883e466210a751935` |
| `elastic_minimizers_euler_lagrange_v3.tex` | 72,901 | `79da73769d362a97bc228df94e67d9a9d3d2641038167413d1fbc855ed8c6e4d` |
| `elastic_minimizers_euler_lagrange_v3_source.zip` | 158,282 | `ae9c282dea8c33f99105bc0cd8fb3affc8498069dfd1f62a652418996535ad99` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e6c664901e07cf1acc1815404c97f4c2962d79ac0a78c3e190479e1eafdeeeb3`) at **`2026-12-29 02:35:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `elastic_minimizers_euler_lagrange_v3.pdf.tsr` certifies `elastic_minimizers_euler_lagrange_v3.pdf` (SHA-256 `12bde6318739f98271e1471fc7226480729f8db9fb93ba6883e466210a751935`) at **`2026-12-29 02:35:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e6c664901e07cf1acc1815404c97f4c2962d79ac0a78c3e190479e1eafdeeeb3`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `elastic_minimizers_euler_lagrange_v3.pdf.ots` certifies `elastic_minimizers_euler_lagrange_v3.pdf` (SHA-256 `12bde6318739f98271e1471fc7226480729f8db9fb93ba6883e466210a751935`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25735807
- **GitHub:** https://github.com/david44hello/paper_elastic_minimizers_euler_lagrange/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25735807`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_elastic_minimizers_euler_lagrange/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_elastic_minimizers_euler_lagrange`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_elastic_minimizers_euler_lagrange (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `elastic_minimizers_euler_lagrange_v3.pdf` and `elastic_minimizers_euler_lagrange_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
