# Cryptographic Timestamp Proof — paper_simultaneous_illumination_parallel_planes (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_simultaneous_illumination_parallel_planes (v2)`
- **Proof Package Generated:** `2026-12-30 15:45:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7d1fecc8359b1fbefe4b8b704ab2117acf75035a5d6c880053a080c0479a64a4`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 15:45:09 UTC** (signed by DigiCert, serial `0xA38BA6E230C2EA6783BCDD79BDA59ADD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 15:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `simultaneous_illumination_parallel_planes_v2.pdf` | 1,122,766 | `ae222f318b0799b76b68063975e4809731de7d6ddf7585ac6e4d339eefa3839a` |
| `simultaneous_illumination_parallel_planes_v2.tex` | 396,872 | `52fb0492a6d8d286db6913ffa822b06b81d319b5af7cb78effbd33ee89431eb2` |
| `simultaneous_illumination_parallel_planes_v2_source.zip` | 126,057 | `293ceb2ff7c2805221965d8b3832504db3c2a7dbc54aaf5d9069061e06630504` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7d1fecc8359b1fbefe4b8b704ab2117acf75035a5d6c880053a080c0479a64a4`) at **`2026-12-30 15:45:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `simultaneous_illumination_parallel_planes_v2.pdf.tsr` certifies `simultaneous_illumination_parallel_planes_v2.pdf` (SHA-256 `ae222f318b0799b76b68063975e4809731de7d6ddf7585ac6e4d339eefa3839a`) at **`2026-12-30 15:45:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7d1fecc8359b1fbefe4b8b704ab2117acf75035a5d6c880053a080c0479a64a4`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `simultaneous_illumination_parallel_planes_v2.pdf.ots` certifies `simultaneous_illumination_parallel_planes_v2.pdf` (SHA-256 `ae222f318b0799b76b68063975e4809731de7d6ddf7585ac6e4d339eefa3839a`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25798055
- **GitHub:** https://github.com/david44hello/paper_simultaneous_illumination_parallel_planes/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25798055`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_simultaneous_illumination_parallel_planes/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_simultaneous_illumination_parallel_planes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_simultaneous_illumination_parallel_planes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `simultaneous_illumination_parallel_planes_v2.pdf` and `simultaneous_illumination_parallel_planes_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
