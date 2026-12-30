# Cryptographic Timestamp Proof — paper_carlsson_loewy_adjacent_support (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_loewy_adjacent_support (v1)`
- **Proof Package Generated:** `2026-12-30 03:55:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `52552d46ccd4aa87a358d53cb4b8c4f819f53274842997e63505b0bd0909a2e6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 03:55:06 UTC** (signed by DigiCert, serial `0xC7F1C42AE50D2B681E147794674A2BFA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 03:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_loewy_adjacent_support_v1.pdf` | 1,499,795 | `d973d95ad33986b1b69a358c43ea77173eafcb614c6e6deeb65c3d496853fe3a` |
| `carlsson_loewy_adjacent_support_v1.tex` | 636,465 | `8234fbc6fb26d57dca3198f457176da5c61343f99ca4ef050a4306dd7bdd8fc6` |
| `carlsson_loewy_adjacent_support_v1_source.zip` | 209,868 | `b783ec1f8040586f4f1823b18628f6e58abfcba8ca2dd8aaa2844e469f3e2889` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `52552d46ccd4aa87a358d53cb4b8c4f819f53274842997e63505b0bd0909a2e6`) at **`2026-12-30 03:55:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_loewy_adjacent_support_v1.pdf.tsr` certifies `carlsson_loewy_adjacent_support_v1.pdf` (SHA-256 `d973d95ad33986b1b69a358c43ea77173eafcb614c6e6deeb65c3d496853fe3a`) at **`2026-12-30 03:55:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `52552d46ccd4aa87a358d53cb4b8c4f819f53274842997e63505b0bd0909a2e6`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_loewy_adjacent_support_v1.pdf.ots` certifies `carlsson_loewy_adjacent_support_v1.pdf` (SHA-256 `d973d95ad33986b1b69a358c43ea77173eafcb614c6e6deeb65c3d496853fe3a`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25775640
- **GitHub:** https://github.com/david44hello/paper_carlsson_loewy_adjacent_support/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25775640`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_loewy_adjacent_support/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_loewy_adjacent_support`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_loewy_adjacent_support (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_loewy_adjacent_support_v1.pdf` and `carlsson_loewy_adjacent_support_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
