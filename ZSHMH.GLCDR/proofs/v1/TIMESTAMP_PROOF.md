# Cryptographic Timestamp Proof — paper_jump_counts_bilinear_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_jump_counts_bilinear_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-30 11:40:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `509437f1ef9f7d751577b86a3bfa27cdae1c164bfc446dd249ac56584d09ab2c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 11:40:32 UTC** (signed by DigiCert, serial `0x7CBAAD75850FC6215975E839D7F5905B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 11:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `jump_counts_bilinear_ergodic_averages_v1.pdf` | 548,762 | `23f87a9dddc327bb2c7269d053269043f52230d495a7d120d7c26ecbef65720f` |
| `jump_counts_bilinear_ergodic_averages_v1.tex` | 105,168 | `618a38ec6247f74b73a35d7ac3ec7e70008d93077e681b7d55caf5f98661bb4b` |
| `jump_counts_bilinear_ergodic_averages_v1_source.zip` | 37,215 | `9514a702f58bbaf0b7f69427e36690208a9417dffe6af0b04aa4683d35ecac37` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `509437f1ef9f7d751577b86a3bfa27cdae1c164bfc446dd249ac56584d09ab2c`) at **`2026-12-30 11:40:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `jump_counts_bilinear_ergodic_averages_v1.pdf.tsr` certifies `jump_counts_bilinear_ergodic_averages_v1.pdf` (SHA-256 `23f87a9dddc327bb2c7269d053269043f52230d495a7d120d7c26ecbef65720f`) at **`2026-12-30 11:40:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `509437f1ef9f7d751577b86a3bfa27cdae1c164bfc446dd249ac56584d09ab2c`) — **Pending Bitcoin confirmation — submitted 2026-12-30 11:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `jump_counts_bilinear_ergodic_averages_v1.pdf.ots` certifies `jump_counts_bilinear_ergodic_averages_v1.pdf` (SHA-256 `23f87a9dddc327bb2c7269d053269043f52230d495a7d120d7c26ecbef65720f`) — **Pending Bitcoin confirmation — submitted 2026-12-30 11:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25789776
- **GitHub:** https://github.com/david44hello/paper_jump_counts_bilinear_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25789776`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_jump_counts_bilinear_ergodic_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_jump_counts_bilinear_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_jump_counts_bilinear_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `jump_counts_bilinear_ergodic_averages_v1.pdf` and `jump_counts_bilinear_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
