# Cryptographic Timestamp Proof — paper_planar_hardy_constant (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_planar_hardy_constant (v1)`
- **Proof Package Generated:** `2026-12-27 08:25:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `00cc04ba396340ac1bd6ce99735ed8f6cc11234ddb0645ef0b84370fd2e025ed`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 08:25:23 UTC** (signed by DigiCert, serial `0x27D02B1D4C2A03210E9472D8B0E05B37`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 08:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `planar_hardy_constant_v1.pdf` | 328,877 | `66eee74568563585e901d64e285cc54b0214e98b4c70e7fbb49e979bb9e4de6d` |
| `planar_hardy_constant_v1.tex` | 12,717 | `8e3d52b7b3caff1b076d765b02a0629ecfbe51e4cfa007f8fb28bc51cac0c6b4` |
| `planar_hardy_constant_v1_source.zip` | 5,664 | `17ab8196ecfeb3dc9a0dfc6ef5786e8eed4ca573e4d31fed2543ec9117053184` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `00cc04ba396340ac1bd6ce99735ed8f6cc11234ddb0645ef0b84370fd2e025ed`) at **`2026-12-27 08:25:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `planar_hardy_constant_v1.pdf.tsr` certifies `planar_hardy_constant_v1.pdf` (SHA-256 `66eee74568563585e901d64e285cc54b0214e98b4c70e7fbb49e979bb9e4de6d`) at **`2026-12-27 08:25:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `00cc04ba396340ac1bd6ce99735ed8f6cc11234ddb0645ef0b84370fd2e025ed`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `planar_hardy_constant_v1.pdf.ots` certifies `planar_hardy_constant_v1.pdf` (SHA-256 `66eee74568563585e901d64e285cc54b0214e98b4c70e7fbb49e979bb9e4de6d`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25679807
- **GitHub:** https://github.com/david44hello/paper_planar_hardy_constant/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25679807`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_planar_hardy_constant/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_planar_hardy_constant`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_planar_hardy_constant (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `planar_hardy_constant_v1.pdf` and `planar_hardy_constant_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
