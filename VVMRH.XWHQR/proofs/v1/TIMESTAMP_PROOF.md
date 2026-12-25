# Cryptographic Timestamp Proof — paper_magnet_strength_law (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_magnet_strength_law (v1)`
- **Proof Package Generated:** `2026-12-25 19:55:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ab9737c60c2dbc19828cadb86fa5ba2120718ac0d1362bccfef539c65d58450b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 19:55:23 UTC** (signed by DigiCert, serial `0x3F5ACBDCA591C01CCE91A29791ACEB00`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 19:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `magnet_strength_law_v1.pdf` | 938,507 | `d2b8f04ea5d70555a6674f3ecd20ad705d49238fc55170da847405289227242f` |
| `magnet_strength_law_v1.tex` | 134,512 | `a0362658b013c273f068b7293467c39d07d38d584073752cd488bb2dfde71bd6` |
| `magnet_strength_law_v1_source.zip` | 203,199 | `37b4e1667c861b960e030ea39ccd8da4e2707eb9693bf8cfeda5c2278bbe5840` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ab9737c60c2dbc19828cadb86fa5ba2120718ac0d1362bccfef539c65d58450b`) at **`2026-12-25 19:55:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `magnet_strength_law_v1.pdf.tsr` certifies `magnet_strength_law_v1.pdf` (SHA-256 `d2b8f04ea5d70555a6674f3ecd20ad705d49238fc55170da847405289227242f`) at **`2026-12-25 19:55:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ab9737c60c2dbc19828cadb86fa5ba2120718ac0d1362bccfef539c65d58450b`) — **Pending Bitcoin confirmation — submitted 2026-12-25 19:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `magnet_strength_law_v1.pdf.ots` certifies `magnet_strength_law_v1.pdf` (SHA-256 `d2b8f04ea5d70555a6674f3ecd20ad705d49238fc55170da847405289227242f`) — **Pending Bitcoin confirmation — submitted 2026-12-25 19:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25639122
- **GitHub:** https://github.com/david44hello/paper_magnet_strength_law/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25639122`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_magnet_strength_law/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_magnet_strength_law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_magnet_strength_law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `magnet_strength_law_v1.pdf` and `magnet_strength_law_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
