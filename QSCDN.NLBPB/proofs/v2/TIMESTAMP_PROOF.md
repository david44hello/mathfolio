# Cryptographic Timestamp Proof — paper_wake_energy_and_propulsion_power (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_wake_energy_and_propulsion_power (v2)`
- **Proof Package Generated:** `2026-12-29 23:35:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `241a4a9eedf796d958bda91a5809eba8b34dbb89299cab32f228252766d55922`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 23:35:10 UTC** (signed by DigiCert, serial `0x45736FA70ED31A8886BEE01A148CDE19`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 23:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `wake_energy_and_propulsion_power_v2.pdf` | 662,873 | `3a443a9186d8b91f1a8c1610f8c337d9b414ac165c882ab8507de84ed22b4834` |
| `wake_energy_and_propulsion_power_v2.tex` | 90,637 | `017a4e070b35f5dc1245b5166f490e492a06e1768107916ecfe66e48695a4055` |
| `wake_energy_and_propulsion_power_v2_source.zip` | 131,484 | `a1183e0bd9154914dd874fc84b001a4e2d6552fa2c480dabc01c259b6dec17e6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `241a4a9eedf796d958bda91a5809eba8b34dbb89299cab32f228252766d55922`) at **`2026-12-29 23:35:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `wake_energy_and_propulsion_power_v2.pdf.tsr` certifies `wake_energy_and_propulsion_power_v2.pdf` (SHA-256 `3a443a9186d8b91f1a8c1610f8c337d9b414ac165c882ab8507de84ed22b4834`) at **`2026-12-29 23:35:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `241a4a9eedf796d958bda91a5809eba8b34dbb89299cab32f228252766d55922`) — **Pending Bitcoin confirmation — submitted 2026-12-29 23:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `wake_energy_and_propulsion_power_v2.pdf.ots` certifies `wake_energy_and_propulsion_power_v2.pdf` (SHA-256 `3a443a9186d8b91f1a8c1610f8c337d9b414ac165c882ab8507de84ed22b4834`) — **Pending Bitcoin confirmation — submitted 2026-12-29 23:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25772317
- **GitHub:** https://github.com/david44hello/paper_wake_energy_and_propulsion_power/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25772317`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_wake_energy_and_propulsion_power/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_wake_energy_and_propulsion_power`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_wake_energy_and_propulsion_power (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `wake_energy_and_propulsion_power_v2.pdf` and `wake_energy_and_propulsion_power_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
