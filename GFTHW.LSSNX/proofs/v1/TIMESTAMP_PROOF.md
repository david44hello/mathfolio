# Cryptographic Timestamp Proof — paper_clumpy_cloud_light_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_clumpy_cloud_light_bounds (v1)`
- **Proof Package Generated:** `2026-12-26 06:20:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6b813c08ec365c490e24fd5da79fe59dc60d3a3060a00185fca37f9bb7d58b78`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 06:20:22 UTC** (signed by DigiCert, serial `0x7FA17D5F3643A424B9F21688DB34DAF9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 06:20 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `clumpy_cloud_light_bounds_v1.pdf` | 1,000,760 | `6d4e0942c09610df851dd592cb36c0d84fb9b6fcd9b04dadb648764c9e7c2fb3` |
| `clumpy_cloud_light_bounds_v1.tex` | 198,562 | `2673c440b3ddbcb83f75f02b59e7c75e62dc83e4b4288b79efdc4cf7714f23dc` |
| `clumpy_cloud_light_bounds_v1_source.zip` | 201,719 | `e68b14df3c84abf175cfd3f96ee258f472d98ec0b0e1eada843423ca7ff11224` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6b813c08ec365c490e24fd5da79fe59dc60d3a3060a00185fca37f9bb7d58b78`) at **`2026-12-26 06:20:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `clumpy_cloud_light_bounds_v1.pdf.tsr` certifies `clumpy_cloud_light_bounds_v1.pdf` (SHA-256 `6d4e0942c09610df851dd592cb36c0d84fb9b6fcd9b04dadb648764c9e7c2fb3`) at **`2026-12-26 06:20:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6b813c08ec365c490e24fd5da79fe59dc60d3a3060a00185fca37f9bb7d58b78`) — **Pending Bitcoin confirmation — submitted 2026-12-26 06:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `clumpy_cloud_light_bounds_v1.pdf.ots` certifies `clumpy_cloud_light_bounds_v1.pdf` (SHA-256 `6d4e0942c09610df851dd592cb36c0d84fb9b6fcd9b04dadb648764c9e7c2fb3`) — **Pending Bitcoin confirmation — submitted 2026-12-26 06:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25648887
- **GitHub:** https://github.com/david44hello/paper_clumpy_cloud_light_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25648887`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_clumpy_cloud_light_bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_clumpy_cloud_light_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_clumpy_cloud_light_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `clumpy_cloud_light_bounds_v1.pdf` and `clumpy_cloud_light_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
