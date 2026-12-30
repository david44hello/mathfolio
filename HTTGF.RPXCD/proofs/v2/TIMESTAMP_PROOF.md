# Cryptographic Timestamp Proof — paper_gas_column_gravity_isothermal (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_gas_column_gravity_isothermal (v2)`
- **Proof Package Generated:** `2026-12-30 15:50:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b27188b53e6242490bd1d893eb6d32d73fe33db256fb0c4ce339e943aff30974`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 15:50:07 UTC** (signed by DigiCert, serial `0x86CD35885AC5A7B0F410DB1355D18589`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982328 at 2026-12-30 16:38:35 UTC** (block hash `000000000000000000009a77c3011048ae428b36a21ea26453e10c37766ae48c`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `gas_column_gravity_isothermal_v2.pdf` | 1,219,829 | `5654cde68b779990e9d900c95028da46bf8cbaa7b480373ec4ff832a6e9f6463` |
| `gas_column_gravity_isothermal_v2.tex` | 425,034 | `16d6ebc1962f2232c61fb1489dea11620c287a4f40376d441935336d398ca73d` |
| `gas_column_gravity_isothermal_v2_source.zip` | 126,981 | `03d30bbda7cc379115ea67280eec0b98bc8056248993d19f831ddff3526a3b40` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b27188b53e6242490bd1d893eb6d32d73fe33db256fb0c4ce339e943aff30974`) at **`2026-12-30 15:50:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `gas_column_gravity_isothermal_v2.pdf.tsr` certifies `gas_column_gravity_isothermal_v2.pdf` (SHA-256 `5654cde68b779990e9d900c95028da46bf8cbaa7b480373ec4ff832a6e9f6463`) at **`2026-12-30 15:50:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b27188b53e6242490bd1d893eb6d32d73fe33db256fb0c4ce339e943aff30974`) — **Confirmed in Bitcoin block #982328 at `2026-12-30 16:38:35 UTC`** (block `000000000000000000009a77c3011048ae428b36a21ea26453e10c37766ae48c`).
- **OpenTimestamps (`.ots`):** `gas_column_gravity_isothermal_v2.pdf.ots` certifies `gas_column_gravity_isothermal_v2.pdf` (SHA-256 `5654cde68b779990e9d900c95028da46bf8cbaa7b480373ec4ff832a6e9f6463`) — **Confirmed in Bitcoin block #982328 at `2026-12-30 16:38:35 UTC`** (block `000000000000000000009a77c3011048ae428b36a21ea26453e10c37766ae48c`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25798126
- **GitHub:** https://github.com/david44hello/paper_gas_column_gravity_isothermal/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25798126`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_gas_column_gravity_isothermal/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_gas_column_gravity_isothermal`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_gas_column_gravity_isothermal (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `gas_column_gravity_isothermal_v2.pdf` and `gas_column_gravity_isothermal_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
