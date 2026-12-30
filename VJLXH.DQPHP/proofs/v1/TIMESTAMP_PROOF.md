# Cryptographic Timestamp Proof — paper_binary_simplex_criterion_multiple_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_binary_simplex_criterion_multiple_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-30 01:38:22 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4a55c82f5fe00a293a6f0cff2b0088921109601ca73eb46d0ae59c60b29c147b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 01:38:16 UTC** (signed by DigiCert, serial `0xA1C5B16092875478A461CCF7DB866DAC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982237 at 2026-12-30 01:50:25 UTC** (block hash `000000000000000000018c89808d200d19c53a2ed09851ec741338c0547f83ac`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `binary_simplex_criterion_multiple_ergodic_averages_v1.pdf` | 1,317,716 | `c4d03527703348b140ec66230b071c2b4578cf942b2ba824775f7fb03fe0dfdb` |
| `binary_simplex_criterion_multiple_ergodic_averages_v1.tex` | 566,889 | `f62755fddd70d953d62a68faa4240902a4f9827330247690e086d8eaf68d2500` |
| `binary_simplex_criterion_multiple_ergodic_averages_v1_source.zip` | 189,464 | `8151b2cade478a67af2c71ce7138998054bb0e464bdb4e0ffa7dde0696b6ab77` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4a55c82f5fe00a293a6f0cff2b0088921109601ca73eb46d0ae59c60b29c147b`) at **`2026-12-30 01:38:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `binary_simplex_criterion_multiple_ergodic_averages_v1.pdf.tsr` certifies `binary_simplex_criterion_multiple_ergodic_averages_v1.pdf` (SHA-256 `c4d03527703348b140ec66230b071c2b4578cf942b2ba824775f7fb03fe0dfdb`) at **`2026-12-30 01:38:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4a55c82f5fe00a293a6f0cff2b0088921109601ca73eb46d0ae59c60b29c147b`) — **Confirmed in Bitcoin block #982237 at `2026-12-30 01:50:25 UTC`** (block `000000000000000000018c89808d200d19c53a2ed09851ec741338c0547f83ac`).
- **OpenTimestamps (`.ots`):** `binary_simplex_criterion_multiple_ergodic_averages_v1.pdf.ots` certifies `binary_simplex_criterion_multiple_ergodic_averages_v1.pdf` (SHA-256 `c4d03527703348b140ec66230b071c2b4578cf942b2ba824775f7fb03fe0dfdb`) — **Confirmed in Bitcoin block #982237 at `2026-12-30 01:50:25 UTC`** (block `000000000000000000018c89808d200d19c53a2ed09851ec741338c0547f83ac`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25773613
- **GitHub:** https://github.com/david44hello/paper_binary_simplex_criterion_multiple_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25773613`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_binary_simplex_criterion_multiple_ergodic_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_binary_simplex_criterion_multiple_ergodic_averages`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `binary_simplex_criterion_multiple_ergodic_averages_v1.pdf` and `binary_simplex_criterion_multiple_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
