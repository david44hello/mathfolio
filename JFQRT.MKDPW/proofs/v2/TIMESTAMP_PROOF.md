# Cryptographic Timestamp Proof — paper_falicov-kimball-model-segregation-at-low-positive-temperature (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_falicov-kimball-model-segregation-at-low-positive-temperature (v2)`
- **Proof Package Generated:** `2026-12-26 01:35:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3bc1692296611f100564df2e2ea7fbc9b3ba5d4043396030574f83fdf4a599c1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 01:35:23 UTC** (signed by DigiCert, serial `0xDF88BFA74742D85F88A3BE9D84A265F2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 01:35 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `falicov_kimball_segregation_low_positive_temperature_v2.pdf` | 524,051 | `adf54f943fcd84ba96db0bd1f55466167905fd7c170b2f892409f57d23f438a6` |
| `falicov_kimball_segregation_low_positive_temperature_v2.tex` | 78,345 | `b13b810892c90a2733a3b9e5ea031c0cadb45b58f8f80333a241f2531081ff6b` |
| `falicov_kimball_segregation_low_positive_temperature_v2_source.zip` | 24,700 | `bae0811b9e47123edf8c673d3d7d41e3b6d8a2ea55e8af4087dc2528684785ee` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3bc1692296611f100564df2e2ea7fbc9b3ba5d4043396030574f83fdf4a599c1`) at **`2026-12-26 01:35:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `falicov_kimball_segregation_low_positive_temperature_v2.pdf.tsr` certifies `falicov_kimball_segregation_low_positive_temperature_v2.pdf` (SHA-256 `adf54f943fcd84ba96db0bd1f55466167905fd7c170b2f892409f57d23f438a6`) at **`2026-12-26 01:35:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3bc1692296611f100564df2e2ea7fbc9b3ba5d4043396030574f83fdf4a599c1`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `falicov_kimball_segregation_low_positive_temperature_v2.pdf.ots` certifies `falicov_kimball_segregation_low_positive_temperature_v2.pdf` (SHA-256 `adf54f943fcd84ba96db0bd1f55466167905fd7c170b2f892409f57d23f438a6`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25644291
- **GitHub:** https://github.com/david44hello/paper_falicov-kimball-model-segregation-at-low-positive-temperature/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25644291`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_falicov-kimball-model-segregation-at-low-positive-temperature/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_falicov-kimball-model-segregation-at-low-positive-temperature`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_falicov-kimball-model-segregation-at-low-positive-temperature (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `falicov_kimball_segregation_low_positive_temperature_v2.pdf` and `falicov_kimball_segregation_low_positive_temperature_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
