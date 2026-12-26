# Cryptographic Timestamp Proof — paper_zero_loss_local_smoothing_d3 (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_zero_loss_local_smoothing_d3 (v2)`
- **Proof Package Generated:** `2026-12-26 17:26:01 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0dab2c6839092ea41ff18c796c4eefe9c80b38da02e59364e433236c1cbc8f91`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 17:25:51 UTC** (signed by DigiCert, serial `0x50C0A0BD5155080AD58DC6263D255577`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 17:26 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `zero_loss_local_smoothing_d3_v2.pdf` | 911,298 | `70890d541d21eac46bb6f4c3f8a9ed4e8db90ed35454a678a8274d56cd6e3b36` |
| `zero_loss_local_smoothing_d3_v2.tex` | 255,480 | `95b6a455a29baec3fd5a7021ff9d4e71d77730114fedabb81f8f3b8b84777e9e` |
| `zero_loss_local_smoothing_d3_v2_source.zip` | 81,207 | `d269e4908b132a8daf73964028964cd3700f281031e4b796351aa6f476a7c1b3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0dab2c6839092ea41ff18c796c4eefe9c80b38da02e59364e433236c1cbc8f91`) at **`2026-12-26 17:25:51 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `zero_loss_local_smoothing_d3_v2.pdf.tsr` certifies `zero_loss_local_smoothing_d3_v2.pdf` (SHA-256 `70890d541d21eac46bb6f4c3f8a9ed4e8db90ed35454a678a8274d56cd6e3b36`) at **`2026-12-26 17:25:51 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0dab2c6839092ea41ff18c796c4eefe9c80b38da02e59364e433236c1cbc8f91`) — **Pending Bitcoin confirmation — submitted 2026-12-26 17:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `zero_loss_local_smoothing_d3_v2.pdf.ots` certifies `zero_loss_local_smoothing_d3_v2.pdf` (SHA-256 `70890d541d21eac46bb6f4c3f8a9ed4e8db90ed35454a678a8274d56cd6e3b36`) — **Pending Bitcoin confirmation — submitted 2026-12-26 17:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25662883
- **GitHub:** https://github.com/david44hello/paper_zero_loss_local_smoothing_d3/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25662883`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_zero_loss_local_smoothing_d3/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_zero_loss_local_smoothing_d3`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_zero_loss_local_smoothing_d3 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `zero_loss_local_smoothing_d3_v2.pdf` and `zero_loss_local_smoothing_d3_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
