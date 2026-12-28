# Cryptographic Timestamp Proof — paper_ferroelectric_and_flexoelectric_limits (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ferroelectric_and_flexoelectric_limits (v1)`
- **Proof Package Generated:** `2026-12-28 16:05:40 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d94bdcc6092e78df80ce24baaba870e1642e962bb01b08a2cecf33e565e696be`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 16:05:32 UTC** (signed by DigiCert, serial `0x3E5D514AC3E14A1A08E87ED56D996235`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982033 at 2026-12-28 17:07:06 UTC** (block hash `000000000000000000013a3d445805f4f18804929181ae3819b45a984d60e07e`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ferroelectric_and_flexoelectric_limits_v1.pdf` | 1,309,595 | `fe95c67edecb29959a44f43214c701c1bf8300cc3a27195064ddf722d834ab59` |
| `ferroelectric_and_flexoelectric_limits_v1.tex` | 285,360 | `ffbe7d1a6b75c185778be71a63e2a058dc832c6dd308b392d1d3f735586a272b` |
| `ferroelectric_and_flexoelectric_limits_v1_source.zip` | 310,342 | `8967986766ca94eb50e998c6c9abf981cba018ca43f6621cb09ff3cb2c39463b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d94bdcc6092e78df80ce24baaba870e1642e962bb01b08a2cecf33e565e696be`) at **`2026-12-28 16:05:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ferroelectric_and_flexoelectric_limits_v1.pdf.tsr` certifies `ferroelectric_and_flexoelectric_limits_v1.pdf` (SHA-256 `fe95c67edecb29959a44f43214c701c1bf8300cc3a27195064ddf722d834ab59`) at **`2026-12-28 16:05:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d94bdcc6092e78df80ce24baaba870e1642e962bb01b08a2cecf33e565e696be`) — **Confirmed in Bitcoin block #982033 at `2026-12-28 17:07:06 UTC`** (block `000000000000000000013a3d445805f4f18804929181ae3819b45a984d60e07e`).
- **OpenTimestamps (`.ots`):** `ferroelectric_and_flexoelectric_limits_v1.pdf.ots` certifies `ferroelectric_and_flexoelectric_limits_v1.pdf` (SHA-256 `fe95c67edecb29959a44f43214c701c1bf8300cc3a27195064ddf722d834ab59`) — **Confirmed in Bitcoin block #982033 at `2026-12-28 17:07:06 UTC`** (block `000000000000000000013a3d445805f4f18804929181ae3819b45a984d60e07e`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25721537
- **GitHub:** https://github.com/david44hello/paper_ferroelectric_and_flexoelectric_limits/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25721537`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_ferroelectric_and_flexoelectric_limits/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_ferroelectric_and_flexoelectric_limits`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_ferroelectric_and_flexoelectric_limits (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ferroelectric_and_flexoelectric_limits_v1.pdf` and `ferroelectric_and_flexoelectric_limits_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
