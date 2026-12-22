# Cryptographic Timestamp Proof — paper_real-exponential-field-semialgebraic-integrals-periods-decidable (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_real-exponential-field-semialgebraic-integrals-periods-decidable (v3)`
- **Proof Package Generated:** `2026-12-20 12:56:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8de9652fdb4f576162b221482ef773ce27a1a2c95a68fefae1ca8aabba182d3d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-20 12:56:09 UTC** (signed by DigiCert, serial `0xFB1C9DD4C6D80519A56F912CB60EAFD5`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #980929 at 2026-12-20 13:23:47 UTC** (block hash `000000000000000000008bdca0d66b669933484662b6860d5a8ac99157839818`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `real_exponential_field_semialgebraic_integrals_periods_decidable_v3.pdf` | 979,387 | `640c4099eb59151e3b359fabc3fa67048150e0d0fb5d6f606256ea56d88451ab` |
| `real_exponential_field_semialgebraic_integrals_periods_decidable_v3_source.zip` | 70,438 | `e95fdd7401cac22ea144ec864346c821c7112ee7ede990ea8cae268112fa26db` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8de9652fdb4f576162b221482ef773ce27a1a2c95a68fefae1ca8aabba182d3d`) at **`2026-12-20 12:56:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `real_exponential_field_semialgebraic_integrals_periods_decidable_v3.pdf.tsr` certifies `real_exponential_field_semialgebraic_integrals_periods_decidable_v3.pdf` (SHA-256 `640c4099eb59151e3b359fabc3fa67048150e0d0fb5d6f606256ea56d88451ab`) at **`2026-12-20 12:56:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8de9652fdb4f576162b221482ef773ce27a1a2c95a68fefae1ca8aabba182d3d`) — **Confirmed in Bitcoin block #980929 at `2026-12-20 13:23:47 UTC`** (block `000000000000000000008bdca0d66b669933484662b6860d5a8ac99157839818`).
- **OpenTimestamps (`.ots`):** `real_exponential_field_semialgebraic_integrals_periods_decidable_v3.pdf.ots` certifies `real_exponential_field_semialgebraic_integrals_periods_decidable_v3.pdf` (SHA-256 `640c4099eb59151e3b359fabc3fa67048150e0d0fb5d6f606256ea56d88451ab`) — **Confirmed in Bitcoin block #980929 at `2026-12-20 13:23:47 UTC`** (block `000000000000000000008bdca0d66b669933484662b6860d5a8ac99157839818`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25450865
- **GitHub:** https://github.com/david44hello/paper_real-exponential-field-semialgebraic-integrals-periods-decidable/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25450865`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_real-exponential-field-semialgebraic-integrals-periods-decidable/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_real-exponential-field-semialgebraic-integrals-periods-decidable`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `real_exponential_field_semialgebraic_integrals_periods_decidable_v3.pdf` and `real_exponential_field_semialgebraic_integrals_periods_decidable_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
