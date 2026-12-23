# Cryptographic Timestamp Proof — paper_metric-current-free-strong-tits-higher-rank-smooth4 (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_metric-current-free-strong-tits-higher-rank-smooth4 (v2)`
- **Proof Package Generated:** `2026-12-23 12:01:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0e7e0f04507711300a132412dd99f0249055d8fd9f52a2526dd3a4ebabd86016`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 12:01:33 UTC** (signed by DigiCert, serial `0x24B020290B75EB507ABC5395FB320099`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 12:01 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `metric_current_free_strong_tits_higher_rank_smooth4_v2.pdf` | 841,008 | `905c1b86cbf6a01d4ea3d02cce2a46f10aba0e87e94b31064446ed376df7defd` |
| `metric_current_free_strong_tits_higher_rank_smooth4_v2.tex` | 262,625 | `b1cb1a5c49bfdc0302c304a094d08ce150f1dc3a04900cb0f0a9c5a6e4c176ae` |
| `metric_current_free_strong_tits_higher_rank_smooth4_v2_source.zip` | 75,354 | `2b439f1462ffe93a75bd973e5a420a4775ecad9ab35bbe050db1640910adf2d4` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0e7e0f04507711300a132412dd99f0249055d8fd9f52a2526dd3a4ebabd86016`) at **`2026-12-23 12:01:33 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `metric_current_free_strong_tits_higher_rank_smooth4_v2.pdf.tsr` certifies `metric_current_free_strong_tits_higher_rank_smooth4_v2.pdf` (SHA-256 `905c1b86cbf6a01d4ea3d02cce2a46f10aba0e87e94b31064446ed376df7defd`) at **`2026-12-23 12:01:33 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0e7e0f04507711300a132412dd99f0249055d8fd9f52a2526dd3a4ebabd86016`) — **Pending Bitcoin confirmation — submitted 2026-12-23 12:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `metric_current_free_strong_tits_higher_rank_smooth4_v2.pdf.ots` certifies `metric_current_free_strong_tits_higher_rank_smooth4_v2.pdf` (SHA-256 `905c1b86cbf6a01d4ea3d02cce2a46f10aba0e87e94b31064446ed376df7defd`) — **Pending Bitcoin confirmation — submitted 2026-12-23 12:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25564781
- **GitHub:** https://github.com/david44hello/paper_metric-current-free-strong-tits-higher-rank-smooth4/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25564781`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_metric-current-free-strong-tits-higher-rank-smooth4/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_metric-current-free-strong-tits-higher-rank-smooth4`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_metric-current-free-strong-tits-higher-rank-smooth4 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `metric_current_free_strong_tits_higher_rank_smooth4_v2.pdf` and `metric_current_free_strong_tits_higher_rank_smooth4_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
