# Cryptographic Timestamp Proof — paper_elastic_minimizers_euler_lagrange (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_elastic_minimizers_euler_lagrange (v1)`
- **Proof Package Generated:** `2026-12-26 04:27:07 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8484c59ca2c4a72afcdab97c69fdb2a690e1959f5496331e891ba1aeff53e277`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 04:27:02 UTC** (signed by DigiCert, serial `0x130A75E038C02458F609B1566BB3962D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 04:27 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `elastic_minimizers_euler_lagrange_v1.pdf` | 446,360 | `df0a6f6998035c96b5bb6cebad6800159c966d08ef676d9d29be40ca32b8a3ab` |
| `elastic_minimizers_euler_lagrange_v1.tex` | 60,172 | `5bcad865e4867cbadebf08bda21e9271c2dd822ff8727cb8600672dfb777b6b1` |
| `elastic_minimizers_euler_lagrange_v1_source.zip` | 20,766 | `667b2d19051c22a58d9512ad67fb3df4b7ccccf0e39734a6406da0966ed55ceb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8484c59ca2c4a72afcdab97c69fdb2a690e1959f5496331e891ba1aeff53e277`) at **`2026-12-26 04:27:02 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `elastic_minimizers_euler_lagrange_v1.pdf.tsr` certifies `elastic_minimizers_euler_lagrange_v1.pdf` (SHA-256 `df0a6f6998035c96b5bb6cebad6800159c966d08ef676d9d29be40ca32b8a3ab`) at **`2026-12-26 04:27:01 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8484c59ca2c4a72afcdab97c69fdb2a690e1959f5496331e891ba1aeff53e277`) — **Pending Bitcoin confirmation — submitted 2026-12-26 04:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `elastic_minimizers_euler_lagrange_v1.pdf.ots` certifies `elastic_minimizers_euler_lagrange_v1.pdf` (SHA-256 `df0a6f6998035c96b5bb6cebad6800159c966d08ef676d9d29be40ca32b8a3ab`) — **Pending Bitcoin confirmation — submitted 2026-12-26 04:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25646632
- **GitHub:** https://github.com/david44hello/paper_elastic_minimizers_euler_lagrange/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25646632`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_elastic_minimizers_euler_lagrange/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_elastic_minimizers_euler_lagrange`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_elastic_minimizers_euler_lagrange (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `elastic_minimizers_euler_lagrange_v1.pdf` and `elastic_minimizers_euler_lagrange_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
