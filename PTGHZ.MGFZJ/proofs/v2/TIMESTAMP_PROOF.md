# Cryptographic Timestamp Proof — paper_silo_floor_load (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_silo_floor_load (v2)`
- **Proof Package Generated:** `2026-12-27 04:36:17 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8b1d43cd798cea1b34e1ff5843a7a7c89e98d68a2aed2fa26f01e01e61764540`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 04:36:11 UTC** (signed by DigiCert, serial `0xC96EB52DBA81BCD2216C028A2175B526`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981793 at 2026-12-27 05:11:33 UTC** (block hash `0000000000000000000098aa73c79af2c6f98e63745925fbc1cb752d16e9ebd5`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `silo_floor_load_v2.pdf` | 860,126 | `d78ec131d56cd822b38c80c7fd5c1622e674d9ada7144a176518ed128e7d0cdd` |
| `silo_floor_load_v2.tex` | 144,178 | `b9cabb59efbcfe6d643012195654a0709943e33c274b1e6292cebcb6c53abc7d` |
| `silo_floor_load_v2_source.zip` | 195,390 | `444f44565d98605afd6aa890d63b851885815cb1319244ec42b8a6c1cfbfb057` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8b1d43cd798cea1b34e1ff5843a7a7c89e98d68a2aed2fa26f01e01e61764540`) at **`2026-12-27 04:36:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `silo_floor_load_v2.pdf.tsr` certifies `silo_floor_load_v2.pdf` (SHA-256 `d78ec131d56cd822b38c80c7fd5c1622e674d9ada7144a176518ed128e7d0cdd`) at **`2026-12-27 04:36:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8b1d43cd798cea1b34e1ff5843a7a7c89e98d68a2aed2fa26f01e01e61764540`) — **Confirmed in Bitcoin block #981793 at `2026-12-27 05:11:33 UTC`** (block `0000000000000000000098aa73c79af2c6f98e63745925fbc1cb752d16e9ebd5`).
- **OpenTimestamps (`.ots`):** `silo_floor_load_v2.pdf.ots` certifies `silo_floor_load_v2.pdf` (SHA-256 `d78ec131d56cd822b38c80c7fd5c1622e674d9ada7144a176518ed128e7d0cdd`) — **Confirmed in Bitcoin block #981793 at `2026-12-27 05:11:33 UTC`** (block `0000000000000000000098aa73c79af2c6f98e63745925fbc1cb752d16e9ebd5`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_silo_floor_load/releases/tag/v2
- **Wayback Machine** (`https://github.com/david44hello/paper_silo_floor_load/releases/tag/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_silo_floor_load`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_silo_floor_load (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `silo_floor_load_v2.pdf` and `silo_floor_load_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
