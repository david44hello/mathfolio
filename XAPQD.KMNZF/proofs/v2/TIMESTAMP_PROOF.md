# Cryptographic Timestamp Proof — paper_2d-thermal-triviality-corner-reduction (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_2d-thermal-triviality-corner-reduction (v2)`
- **Proof Package Generated:** `2026-12-20 03:16:00 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `09631615a8d83fb95dc8b1d51846174c2e90a555b842506b5e4d4a824028e7f6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-20 03:15:54 UTC** (signed by DigiCert, serial `0xB2B7BB93643AA38C65D3EB1A6E7A6E1D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #980871 at 2026-12-20 03:25:21 UTC** (block hash `0000000000000000000043360986b7c340921748c430c8ee729ddfee4ace166c`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `SHA256SUMS` | 312 | `53cfa7c912a3395b0c09de5599fcc800ece11ff24d0dd908ee3c4e3c3c1a516f` |
| `2d_thermal_triviality_corner_reduction_v2.pdf` | 674,029 | `26cb2dd7807788541adfd1e6f4323a56c979a273a5e6a8684576709a35153a04` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `09631615a8d83fb95dc8b1d51846174c2e90a555b842506b5e4d4a824028e7f6`) at **`2026-12-20 03:15:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `2d_thermal_triviality_corner_reduction_v2.pdf.tsr` certifies `2d_thermal_triviality_corner_reduction_v2.pdf` (SHA-256 `26cb2dd7807788541adfd1e6f4323a56c979a273a5e6a8684576709a35153a04`) at **`2026-12-20 03:15:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `09631615a8d83fb95dc8b1d51846174c2e90a555b842506b5e4d4a824028e7f6`) — **Confirmed in Bitcoin block #980871 at `2026-12-20 03:25:21 UTC`** (block `0000000000000000000043360986b7c340921748c430c8ee729ddfee4ace166c`).
- **OpenTimestamps (`.ots`):** `2d_thermal_triviality_corner_reduction_v2.pdf.ots` certifies `2d_thermal_triviality_corner_reduction_v2.pdf` (SHA-256 `26cb2dd7807788541adfd1e6f4323a56c979a273a5e6a8684576709a35153a04`) — **Confirmed in Bitcoin block #980871 at `2026-12-20 03:25:21 UTC`** (block `0000000000000000000043360986b7c340921748c430c8ee729ddfee4ace166c`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_2d-thermal-triviality-corner-reduction/tree/v2
- **Wayback Machine** (`https://github.com/david44hello/paper_2d-thermal-triviality-corner-reduction/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_2d-thermal-triviality-corner-reduction`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_2d-thermal-triviality-corner-reduction (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `2d_thermal_triviality_corner_reduction_v2.pdf` and `2d_thermal_triviality_corner_reduction_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
