# Cryptographic Timestamp Proof — paper_generalized-sqg-finite-time-blowup (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_generalized-sqg-finite-time-blowup (v1)`
- **Proof Package Generated:** `2026-12-26 03:20:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1c2a9e560bedde1ba93542c8453b0696e750ef00e4879766e06f3d94f1f6fb8f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 03:20:22 UTC** (signed by DigiCert, serial `0xB6D100DE924D75348B9B37F444005C3D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 03:20 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `generalized_sqg_finite_time_blowup_v1.pdf` | 951,306 | `af9562516e8bc5931accdd2f3bca3641c1b1e6c473325898931b49cd26a68833` |
| `generalized_sqg_finite_time_blowup_v1.tex` | 12,640 | `e95470a3ca3c18191bc040e26dd0ed910e859fc29ae8d006845918d0d69a5ea8` |
| `generalized_sqg_finite_time_blowup_v1_source.zip` | 92,796 | `574ca36e4eccfeac6dd2cf53caf8852598e7cd558ec5b0a59ed0af2994ebc6b3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1c2a9e560bedde1ba93542c8453b0696e750ef00e4879766e06f3d94f1f6fb8f`) at **`2026-12-26 03:20:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `generalized_sqg_finite_time_blowup_v1.pdf.tsr` certifies `generalized_sqg_finite_time_blowup_v1.pdf` (SHA-256 `af9562516e8bc5931accdd2f3bca3641c1b1e6c473325898931b49cd26a68833`) at **`2026-12-26 03:20:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1c2a9e560bedde1ba93542c8453b0696e750ef00e4879766e06f3d94f1f6fb8f`) — **Pending Bitcoin confirmation — submitted 2026-12-26 03:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `generalized_sqg_finite_time_blowup_v1.pdf.ots` certifies `generalized_sqg_finite_time_blowup_v1.pdf` (SHA-256 `af9562516e8bc5931accdd2f3bca3641c1b1e6c473325898931b49cd26a68833`) — **Pending Bitcoin confirmation — submitted 2026-12-26 03:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25645760
- **GitHub:** https://github.com/david44hello/paper_generalized-sqg-finite-time-blowup/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25645760`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_generalized-sqg-finite-time-blowup/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_generalized-sqg-finite-time-blowup`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_generalized-sqg-finite-time-blowup (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `generalized_sqg_finite_time_blowup_v1.pdf` and `generalized_sqg_finite_time_blowup_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
