# Cryptographic Timestamp Proof — paper_polya_lipschitz_high_frequency (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_lipschitz_high_frequency (v1)`
- **Proof Package Generated:** `2026-12-26 11:45:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `42a6d0a1b99136f5d48123bab79a0ffa75be3cd2435ef85d71de8b8a27d307e6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 11:45:24 UTC** (signed by DigiCert, serial `0xE91174EC7BA161F75E08C783BF4485F3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981689 at 2026-12-26 13:32:07 UTC** (block hash `000000000000000000018567aad4cec4efffaed57016c699734ca6d507146fab`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_lipschitz_high_frequency_v1.pdf` | 554,130 | `c8eda6eca9e89afaa7ad06ff0f43d433ceea3637ed0659d0a958842a86c97fab` |
| `polya_lipschitz_high_frequency_v1.tex` | 124,587 | `44cabfdd8380af88d2c5e8dcb3981d426b4c339574b61e85c60c2c5637580313` |
| `polya_lipschitz_high_frequency_v1_source.zip` | 43,305 | `d490f2a0ff3578448d9ed7e175532f13e484438b39d6fa940f761349f121c01e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `42a6d0a1b99136f5d48123bab79a0ffa75be3cd2435ef85d71de8b8a27d307e6`) at **`2026-12-26 11:45:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_lipschitz_high_frequency_v1.pdf.tsr` certifies `polya_lipschitz_high_frequency_v1.pdf` (SHA-256 `c8eda6eca9e89afaa7ad06ff0f43d433ceea3637ed0659d0a958842a86c97fab`) at **`2026-12-26 11:45:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `42a6d0a1b99136f5d48123bab79a0ffa75be3cd2435ef85d71de8b8a27d307e6`) — **Confirmed in Bitcoin block #981689 at `2026-12-26 13:32:07 UTC`** (block `000000000000000000018567aad4cec4efffaed57016c699734ca6d507146fab`).
- **OpenTimestamps (`.ots`):** `polya_lipschitz_high_frequency_v1.pdf.ots` certifies `polya_lipschitz_high_frequency_v1.pdf` (SHA-256 `c8eda6eca9e89afaa7ad06ff0f43d433ceea3637ed0659d0a958842a86c97fab`) — **Confirmed in Bitcoin block #981689 at `2026-12-26 13:32:07 UTC`** (block `000000000000000000018567aad4cec4efffaed57016c699734ca6d507146fab`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25655099
- **GitHub:** https://github.com/david44hello/paper_polya_lipschitz_high_frequency/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25655099`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_lipschitz_high_frequency/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_lipschitz_high_frequency`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_lipschitz_high_frequency (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_lipschitz_high_frequency_v1.pdf` and `polya_lipschitz_high_frequency_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
