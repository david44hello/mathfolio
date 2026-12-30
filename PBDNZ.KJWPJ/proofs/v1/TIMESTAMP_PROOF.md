# Cryptographic Timestamp Proof — paper_suspension_viscosity_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_suspension_viscosity_bounds (v1)`
- **Proof Package Generated:** `2026-12-30 02:55:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6a29dfa55fabe1683210a066d20f6d24bcde660687e721bb2c70d615af8876fa`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 02:55:08 UTC** (signed by DigiCert, serial `0xA22785D01D3710FA90D7BA05BD50DC96`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982245 at 2026-12-30 03:07:13 UTC** (block hash `000000000000000000001578ceef7bfebd18dd6b27a2e4fd2c10093f7968c2f3`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `suspension_viscosity_bounds_v1.pdf` | 1,035,436 | `60392703c1b4769a39ffdd299686a158cfedbb9f7395772ee3f861739c069ba8` |
| `suspension_viscosity_bounds_v1.tex` | 329,455 | `e9a7505456b48ca6f7892958f46c801c823b53742134e696a7bc9e8a775f8a60` |
| `suspension_viscosity_bounds_v1_source.zip` | 218,983 | `5ede32524123028a4bae24ac85ba7a99026e7a4ec5cf9cbc3aa47b4f37e97b7c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6a29dfa55fabe1683210a066d20f6d24bcde660687e721bb2c70d615af8876fa`) at **`2026-12-30 02:55:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `suspension_viscosity_bounds_v1.pdf.tsr` certifies `suspension_viscosity_bounds_v1.pdf` (SHA-256 `60392703c1b4769a39ffdd299686a158cfedbb9f7395772ee3f861739c069ba8`) at **`2026-12-30 02:55:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6a29dfa55fabe1683210a066d20f6d24bcde660687e721bb2c70d615af8876fa`) — **Confirmed in Bitcoin block #982245 at `2026-12-30 03:07:13 UTC`** (block `000000000000000000001578ceef7bfebd18dd6b27a2e4fd2c10093f7968c2f3`).
- **OpenTimestamps (`.ots`):** `suspension_viscosity_bounds_v1.pdf.ots` certifies `suspension_viscosity_bounds_v1.pdf` (SHA-256 `60392703c1b4769a39ffdd299686a158cfedbb9f7395772ee3f861739c069ba8`) — **Confirmed in Bitcoin block #982245 at `2026-12-30 03:07:13 UTC`** (block `000000000000000000001578ceef7bfebd18dd6b27a2e4fd2c10093f7968c2f3`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25773980
- **GitHub:** https://github.com/david44hello/paper_suspension_viscosity_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25773980`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_suspension_viscosity_bounds/tree/v1`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_suspension_viscosity_bounds`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `suspension_viscosity_bounds_v1.pdf` and `suspension_viscosity_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
