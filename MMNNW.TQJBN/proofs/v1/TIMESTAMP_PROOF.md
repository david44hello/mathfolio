# Cryptographic Timestamp Proof — paper_pointwise_gowers_nilpotent_groups (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_pointwise_gowers_nilpotent_groups (v1)`
- **Proof Package Generated:** `2026-12-31 23:55:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ad77fe12f93b5a0fb4de2d9b0579d5ceed453da3ab38db2b05b318d480c77906`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 23:55:08 UTC** (signed by DigiCert, serial `0xFB1604B5C6A067B7622FCE95DF5DF71A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 23:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `pointwise_gowers_nilpotent_groups_v1.pdf` | 742,364 | `a9e295c02a0092953a859e2332041bb87257e55f68deeda6fad7c24af00d165c` |
| `pointwise_gowers_nilpotent_groups_v1.tex` | 150,460 | `ff13473d3989f8c631fb21603fa39d4ebeeab33e2be47e3f87b3d2f62e9284bf` |
| `pointwise_gowers_nilpotent_groups_v1_source.zip` | 46,141 | `9ca57647639c8818bdc3fa69c1b3c275f22b5c9f5fc48ad5f436311644d1bc3a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ad77fe12f93b5a0fb4de2d9b0579d5ceed453da3ab38db2b05b318d480c77906`) at **`2026-12-31 23:55:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `pointwise_gowers_nilpotent_groups_v1.pdf.tsr` certifies `pointwise_gowers_nilpotent_groups_v1.pdf` (SHA-256 `a9e295c02a0092953a859e2332041bb87257e55f68deeda6fad7c24af00d165c`) at **`2026-12-31 23:55:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ad77fe12f93b5a0fb4de2d9b0579d5ceed453da3ab38db2b05b318d480c77906`) — **Pending Bitcoin confirmation — submitted 2026-12-31 23:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `pointwise_gowers_nilpotent_groups_v1.pdf.ots` certifies `pointwise_gowers_nilpotent_groups_v1.pdf` (SHA-256 `a9e295c02a0092953a859e2332041bb87257e55f68deeda6fad7c24af00d165c`) — **Pending Bitcoin confirmation — submitted 2026-12-31 23:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25853258
- **GitHub:** https://github.com/david44hello/paper_pointwise_gowers_nilpotent_groups/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25853258`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_pointwise_gowers_nilpotent_groups/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_pointwise_gowers_nilpotent_groups`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_pointwise_gowers_nilpotent_groups (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `pointwise_gowers_nilpotent_groups_v1.pdf` and `pointwise_gowers_nilpotent_groups_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
