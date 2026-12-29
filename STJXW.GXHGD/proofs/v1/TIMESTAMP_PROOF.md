# Cryptographic Timestamp Proof — paper_hadwiger_illumination_anti_blocking (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_anti_blocking (v1)`
- **Proof Package Generated:** `2026-12-29 19:41:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b1edb9a5fe17864c79b434bd6cb6934be45fa8fee896acdff67007e56d10fe1d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 19:41:02 UTC** (signed by DigiCert, serial `0x74BFA08E422CF6A3D4A65FF8628354F7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982210 at 2026-12-29 20:41:32 UTC** (block hash `000000000000000000019ef5be4fd83e4d6fce1667a51a316ffcef8057e4aa9a`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_anti_blocking_v1.pdf` | 540,974 | `47be750d9061b6d827b09f7fb7fca7ba6a017bd4e55dd762f141f3b3319c67a0` |
| `hadwiger_illumination_anti_blocking_v1.tex` | 97,248 | `0c3a67022f40aa0355c91186bd180b9d556613652e30485dca2c217de178e3dd` |
| `hadwiger_illumination_anti_blocking_v1_source.zip` | 33,386 | `7a69aa787c83894506a12bd0f62e716a4f7dfcc34e18574c4068249a3bb962ec` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b1edb9a5fe17864c79b434bd6cb6934be45fa8fee896acdff67007e56d10fe1d`) at **`2026-12-29 19:41:02 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_anti_blocking_v1.pdf.tsr` certifies `hadwiger_illumination_anti_blocking_v1.pdf` (SHA-256 `47be750d9061b6d827b09f7fb7fca7ba6a017bd4e55dd762f141f3b3319c67a0`) at **`2026-12-29 19:41:02 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b1edb9a5fe17864c79b434bd6cb6934be45fa8fee896acdff67007e56d10fe1d`) — **Confirmed in Bitcoin block #982210 at `2026-12-29 20:41:32 UTC`** (block `000000000000000000019ef5be4fd83e4d6fce1667a51a316ffcef8057e4aa9a`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_anti_blocking_v1.pdf.ots` certifies `hadwiger_illumination_anti_blocking_v1.pdf` (SHA-256 `47be750d9061b6d827b09f7fb7fca7ba6a017bd4e55dd762f141f3b3319c67a0`) — **Confirmed in Bitcoin block #982210 at `2026-12-29 20:41:32 UTC`** (block `000000000000000000019ef5be4fd83e4d6fce1667a51a316ffcef8057e4aa9a`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25766531
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_anti_blocking/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25766531`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_anti_blocking/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_anti_blocking`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_anti_blocking (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_anti_blocking_v1.pdf` and `hadwiger_illumination_anti_blocking_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
