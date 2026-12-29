# Cryptographic Timestamp Proof — paper_hadwiger_illumination_projections (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_projections (v1)`
- **Proof Package Generated:** `2026-12-29 20:25:40 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `595dd5a7fce03453a5839d4b8b84728fce7952574c4fdfca962995b5a0ea175e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 20:25:34 UTC** (signed by DigiCert, serial `0xE094380A5A12243C72D61B129A0CF593`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 20:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_projections_v1.pdf` | 871,017 | `fa751444907fc75f6892fda79c33d0bc12f70d303280c37ba54775c1ef8659f2` |
| `hadwiger_illumination_projections_v1.tex` | 258,199 | `6007467f0ec8a08140d3820a6eb7a465c83e378304e356dabf2698dd626fb334` |
| `hadwiger_illumination_projections_v1_source.zip` | 87,525 | `d0069777cca676ba6a3821a88c2d13b8db4e99add7a840f44c5c32fed275006d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `595dd5a7fce03453a5839d4b8b84728fce7952574c4fdfca962995b5a0ea175e`) at **`2026-12-29 20:25:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_projections_v1.pdf.tsr` certifies `hadwiger_illumination_projections_v1.pdf` (SHA-256 `fa751444907fc75f6892fda79c33d0bc12f70d303280c37ba54775c1ef8659f2`) at **`2026-12-29 20:25:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `595dd5a7fce03453a5839d4b8b84728fce7952574c4fdfca962995b5a0ea175e`) — **Pending Bitcoin confirmation — submitted 2026-12-29 20:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_projections_v1.pdf.ots` certifies `hadwiger_illumination_projections_v1.pdf` (SHA-256 `fa751444907fc75f6892fda79c33d0bc12f70d303280c37ba54775c1ef8659f2`) — **Pending Bitcoin confirmation — submitted 2026-12-29 20:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25767553
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_projections/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25767553`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_projections/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_projections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_projections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_projections_v1.pdf` and `hadwiger_illumination_projections_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
