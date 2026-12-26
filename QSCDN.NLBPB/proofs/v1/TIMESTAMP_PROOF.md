# Cryptographic Timestamp Proof — paper_wake_energy_and_propulsion_power (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_wake_energy_and_propulsion_power (v1)`
- **Proof Package Generated:** `2026-12-26 16:05:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2c401e9d85d4f23867a0d087e0889d930d50d8d3548d05de2db8f49a49946898`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 16:05:20 UTC** (signed by DigiCert, serial `0xFE25ED2D005AC8A13708455B24826DAB`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 16:05 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `wake_energy_and_propulsion_power_v1.pdf` | 637,172 | `bce185f287acbc22bcd9501abf0aebc82e0ae1f5417217edc5226da2c382da06` |
| `wake_energy_and_propulsion_power_v1.tex` | 90,206 | `f623e4bdd7637d58e89d2cbbc36717906848cdfa322ad7651330edb75d838f8e` |
| `wake_energy_and_propulsion_power_v1_source.zip` | 131,369 | `fef9e604e760a912b2e10bf9c60be978af3e64cc12415be6255f0c13594e2458` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2c401e9d85d4f23867a0d087e0889d930d50d8d3548d05de2db8f49a49946898`) at **`2026-12-26 16:05:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `wake_energy_and_propulsion_power_v1.pdf.tsr` certifies `wake_energy_and_propulsion_power_v1.pdf` (SHA-256 `bce185f287acbc22bcd9501abf0aebc82e0ae1f5417217edc5226da2c382da06`) at **`2026-12-26 16:05:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2c401e9d85d4f23867a0d087e0889d930d50d8d3548d05de2db8f49a49946898`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `wake_energy_and_propulsion_power_v1.pdf.ots` certifies `wake_energy_and_propulsion_power_v1.pdf` (SHA-256 `bce185f287acbc22bcd9501abf0aebc82e0ae1f5417217edc5226da2c382da06`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25660634
- **GitHub:** https://github.com/david44hello/paper_wake_energy_and_propulsion_power/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25660634`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_wake_energy_and_propulsion_power/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_wake_energy_and_propulsion_power`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_wake_energy_and_propulsion_power (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `wake_energy_and_propulsion_power_v1.pdf` and `wake_energy_and_propulsion_power_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
