# Cryptographic Timestamp Proof — paper_illumination_volume_bound_simplices (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_illumination_volume_bound_simplices (v1)`
- **Proof Package Generated:** `2026-12-28 18:21:18 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `11f2b55940c79b471951af53505ed140be6aef06b80ed6db1c310c75c49613d1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 18:21:12 UTC** (signed by DigiCert, serial `0xAE56E8636D0EBBE78CC93497E3B3A9A3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982046 at 2026-12-28 18:41:45 UTC** (block hash `000000000000000000011720d1d84dd2f5f7b71cca8ee54248e68ae2ceba3e1f`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `illumination_volume_bound_simplices_v1.pdf` | 518,353 | `f01ff66f6083a80daede7f93712fcb78f336604fb5e282d5059a5084c3c5560f` |
| `illumination_volume_bound_simplices_v1.tex` | 96,713 | `61918894bce5e17e605d23ed70e4e712b246aa827b104f687f791069f9f0ff13` |
| `illumination_volume_bound_simplices_v1_source.zip` | 33,963 | `06e2e9bad7158106af7a38c6d693ed63d7cfbd3f85313169975293cc89887273` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `11f2b55940c79b471951af53505ed140be6aef06b80ed6db1c310c75c49613d1`) at **`2026-12-28 18:21:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `illumination_volume_bound_simplices_v1.pdf.tsr` certifies `illumination_volume_bound_simplices_v1.pdf` (SHA-256 `f01ff66f6083a80daede7f93712fcb78f336604fb5e282d5059a5084c3c5560f`) at **`2026-12-28 18:21:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `11f2b55940c79b471951af53505ed140be6aef06b80ed6db1c310c75c49613d1`) — **Confirmed in Bitcoin block #982046 at `2026-12-28 18:41:45 UTC`** (block `000000000000000000011720d1d84dd2f5f7b71cca8ee54248e68ae2ceba3e1f`).
- **OpenTimestamps (`.ots`):** `illumination_volume_bound_simplices_v1.pdf.ots` certifies `illumination_volume_bound_simplices_v1.pdf` (SHA-256 `f01ff66f6083a80daede7f93712fcb78f336604fb5e282d5059a5084c3c5560f`) — **Confirmed in Bitcoin block #982046 at `2026-12-28 18:41:45 UTC`** (block `000000000000000000011720d1d84dd2f5f7b71cca8ee54248e68ae2ceba3e1f`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25725086
- **GitHub:** https://github.com/david44hello/paper_illumination_volume_bound_simplices/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25725086`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_illumination_volume_bound_simplices/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_illumination_volume_bound_simplices`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_illumination_volume_bound_simplices (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `illumination_volume_bound_simplices_v1.pdf` and `illumination_volume_bound_simplices_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
