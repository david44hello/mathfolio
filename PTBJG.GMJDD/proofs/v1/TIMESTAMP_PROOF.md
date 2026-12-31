# Cryptographic Timestamp Proof — paper_gaussian_factor_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_gaussian_factor_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-30 23:00:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f03d69915a5463e379b29f3049bc4bec6d5cb53c46fb9bc134a5bf58b6e1973b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 23:00:06 UTC** (signed by DigiCert, serial `0xE56D8A9E3933DD577D13182AC2A069E9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982373 at 2026-12-30 23:09:42 UTC** (block hash `0000000000000000000049358b9c545d205cab2402355d1e168a3f709e12a475`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `gaussian_factor_ergodic_averages_v1.pdf` | 1,552,170 | `ce12d9b4efe0bd39d5bc6d256177f0ad69c72cc46fee9d8d106cffb5418abc69` |
| `gaussian_factor_ergodic_averages_v1.tex` | 732,540 | `6db35e64ee5acd6340fe1f1fd7e98e2eeafd307fc696457c32667f118e41fc88` |
| `gaussian_factor_ergodic_averages_v1_source.zip` | 243,439 | `a13c38e48cb5b1172bc90d566e9c4cdb30da4a8997e3317fe16bc28f57c4dabc` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f03d69915a5463e379b29f3049bc4bec6d5cb53c46fb9bc134a5bf58b6e1973b`) at **`2026-12-30 23:00:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `gaussian_factor_ergodic_averages_v1.pdf.tsr` certifies `gaussian_factor_ergodic_averages_v1.pdf` (SHA-256 `ce12d9b4efe0bd39d5bc6d256177f0ad69c72cc46fee9d8d106cffb5418abc69`) at **`2026-12-30 23:00:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f03d69915a5463e379b29f3049bc4bec6d5cb53c46fb9bc134a5bf58b6e1973b`) — **Confirmed in Bitcoin block #982373 at `2026-12-30 23:09:42 UTC`** (block `0000000000000000000049358b9c545d205cab2402355d1e168a3f709e12a475`).
- **OpenTimestamps (`.ots`):** `gaussian_factor_ergodic_averages_v1.pdf.ots` certifies `gaussian_factor_ergodic_averages_v1.pdf` (SHA-256 `ce12d9b4efe0bd39d5bc6d256177f0ad69c72cc46fee9d8d106cffb5418abc69`) — **Confirmed in Bitcoin block #982373 at `2026-12-30 23:09:42 UTC`** (block `0000000000000000000049358b9c545d205cab2402355d1e168a3f709e12a475`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811221
- **GitHub:** https://github.com/david44hello/paper_gaussian_factor_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811221`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_gaussian_factor_ergodic_averages/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_gaussian_factor_ergodic_averages`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `gaussian_factor_ergodic_averages_v1.pdf` and `gaussian_factor_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
