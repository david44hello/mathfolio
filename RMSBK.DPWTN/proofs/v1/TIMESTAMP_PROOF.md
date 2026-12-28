# Cryptographic Timestamp Proof — paper_couette_flow_unstable_steady_states (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_couette_flow_unstable_steady_states (v1)`
- **Proof Package Generated:** `2026-12-26 09:37:06 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9c992bc79d53feb35793d4ce7d27fce711b137ddcfe1952d9ee831f44f00a1f5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 09:37:00 UTC** (signed by DigiCert, serial `0x4036F301E993772D4CACEAE56FFEE450`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981672 at 2026-12-26 09:56:17 UTC** (block hash `000000000000000000019f9df6e7d3bf6020d2477da18f06576e21214b243ae2`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `couette_flow_unstable_steady_states_v1.pdf` | 682,971 | `587522bde588e5514814ccd31f08a87b79636a81e243a9d0a429b22dd328299d` |
| `couette_flow_unstable_steady_states_v1.tex` | 136,583 | `cdc5144983b3ac4c9dc0ec9d7f2793899a6eeb5b56e34be3a0a6d4c472f98e9e` |
| `couette_flow_unstable_steady_states_v1_source.zip` | 44,714 | `ceef8fe8486eec676adbf053cd8e8c86cc01773033d6cc4e2932330ca607c855` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9c992bc79d53feb35793d4ce7d27fce711b137ddcfe1952d9ee831f44f00a1f5`) at **`2026-12-26 09:37:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `couette_flow_unstable_steady_states_v1.pdf.tsr` certifies `couette_flow_unstable_steady_states_v1.pdf` (SHA-256 `587522bde588e5514814ccd31f08a87b79636a81e243a9d0a429b22dd328299d`) at **`2026-12-26 09:37:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9c992bc79d53feb35793d4ce7d27fce711b137ddcfe1952d9ee831f44f00a1f5`) — **Confirmed in Bitcoin block #981672 at `2026-12-26 09:56:17 UTC`** (block `000000000000000000019f9df6e7d3bf6020d2477da18f06576e21214b243ae2`).
- **OpenTimestamps (`.ots`):** `couette_flow_unstable_steady_states_v1.pdf.ots` certifies `couette_flow_unstable_steady_states_v1.pdf` (SHA-256 `587522bde588e5514814ccd31f08a87b79636a81e243a9d0a429b22dd328299d`) — **Confirmed in Bitcoin block #981672 at `2026-12-26 09:56:17 UTC`** (block `000000000000000000019f9df6e7d3bf6020d2477da18f06576e21214b243ae2`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25652471
- **GitHub:** https://github.com/david44hello/paper_couette_flow_unstable_steady_states/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25652471`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_couette_flow_unstable_steady_states/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_couette_flow_unstable_steady_states`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_couette_flow_unstable_steady_states (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `couette_flow_unstable_steady_states_v1.pdf` and `couette_flow_unstable_steady_states_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
