# Cryptographic Timestamp Proof — paper_round-hole-drops-hubbard-model (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_round-hole-drops-hubbard-model (v2)`
- **Proof Package Generated:** `2026-12-28 13:35:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a694777c9f150fd7b6b6395e2394461e0668cfc21bb3fd88f156d2eb1d252758`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 13:35:09 UTC** (signed by DigiCert, serial `0x505FFF06FC07E01A7F527C5878240047`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 13:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `round_hole_drops_hubbard_model_v2.pdf` | 537,185 | `e793915fc11d703f928db2d2665c392c59eccc52fefd8cd5d2e8f27b02f8116d` |
| `round_hole_drops_hubbard_model_v2.tex` | 95,878 | `60207218aaae3043c9fc96eb80c7e1089f2cf2d3f2ffb0ba7bb87ea4c08fe846` |
| `round_hole_drops_hubbard_model_v2_source.zip` | 31,483 | `bf7a61eb4aaffa5f20bd8f8edf61d3b4642d2697cfb555a005d68fef39e4021a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a694777c9f150fd7b6b6395e2394461e0668cfc21bb3fd88f156d2eb1d252758`) at **`2026-12-28 13:35:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `round_hole_drops_hubbard_model_v2.pdf.tsr` certifies `round_hole_drops_hubbard_model_v2.pdf` (SHA-256 `e793915fc11d703f928db2d2665c392c59eccc52fefd8cd5d2e8f27b02f8116d`) at **`2026-12-28 13:35:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a694777c9f150fd7b6b6395e2394461e0668cfc21bb3fd88f156d2eb1d252758`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `round_hole_drops_hubbard_model_v2.pdf.ots` certifies `round_hole_drops_hubbard_model_v2.pdf` (SHA-256 `e793915fc11d703f928db2d2665c392c59eccc52fefd8cd5d2e8f27b02f8116d`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_round-hole-drops-hubbard-model/tree/v2
- **Wayback Machine** (`https://github.com/david44hello/paper_round-hole-drops-hubbard-model/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_round-hole-drops-hubbard-model`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_round-hole-drops-hubbard-model (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `round_hole_drops_hubbard_model_v2.pdf` and `round_hole_drops_hubbard_model_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
