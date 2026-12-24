# Cryptographic Timestamp Proof — paper_falicov-kimball-model-segregation-at-low-positive-temperature (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_falicov-kimball-model-segregation-at-low-positive-temperature (v1)`
- **Proof Package Generated:** `2026-12-24 15:05:37 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5f55f1ac891b4b41adcb52e6d816e6a0bff17d472f83b35d992407f39870ba97`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 15:05:31 UTC** (signed by DigiCert, serial `0x7A266B75743A1E7D499B51987DB776B0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 15:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `falicov_kimball_segregation_low_positive_temperature_v1.pdf` | 497,345 | `d257fc54fc8a40f26be26bfe8609ff6694d8216d58d2d304668907d4bdc24cd5` |
| `falicov_kimball_segregation_low_positive_temperature_v1.tex` | 77,879 | `3ba995451dcdbdf5ff484a6eef2e3ddae0712c4e72ea10d5f3e53494938ff946` |
| `falicov_kimball_segregation_low_positive_temperature_v1_source.zip` | 24,600 | `b06cc38e3c5dc3adaeb178476da692731a413d68556c5cb2e126693effe7a83a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5f55f1ac891b4b41adcb52e6d816e6a0bff17d472f83b35d992407f39870ba97`) at **`2026-12-24 15:05:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `falicov_kimball_segregation_low_positive_temperature_v1.pdf.tsr` certifies `falicov_kimball_segregation_low_positive_temperature_v1.pdf` (SHA-256 `d257fc54fc8a40f26be26bfe8609ff6694d8216d58d2d304668907d4bdc24cd5`) at **`2026-12-24 15:05:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5f55f1ac891b4b41adcb52e6d816e6a0bff17d472f83b35d992407f39870ba97`) — **Pending Bitcoin confirmation — submitted 2026-12-24 15:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `falicov_kimball_segregation_low_positive_temperature_v1.pdf.ots` certifies `falicov_kimball_segregation_low_positive_temperature_v1.pdf` (SHA-256 `d257fc54fc8a40f26be26bfe8609ff6694d8216d58d2d304668907d4bdc24cd5`) — **Pending Bitcoin confirmation — submitted 2026-12-24 15:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25604180
- **GitHub:** https://github.com/david44hello/paper_falicov-kimball-model-segregation-at-low-positive-temperature/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25604180`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_falicov-kimball-model-segregation-at-low-positive-temperature/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_falicov-kimball-model-segregation-at-low-positive-temperature`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_falicov-kimball-model-segregation-at-low-positive-temperature (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `falicov_kimball_segregation_low_positive_temperature_v1.pdf` and `falicov_kimball_segregation_low_positive_temperature_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
