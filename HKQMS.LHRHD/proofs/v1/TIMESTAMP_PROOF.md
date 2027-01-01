# Cryptographic Timestamp Proof — paper_dobrushin_exposure_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_dobrushin_exposure_peeling (v1)`
- **Proof Package Generated:** `2027-01-01 14:25:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `92c79e5075b9f3f7d4c6feacd39877c8a9d88811d8dc2e7c0c873917a10044b8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 14:25:06 UTC** (signed by DigiCert, serial `0x8A698763612C573C55EF45C9E212DFB5`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 14:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `dobrushin_exposure_peeling_v1.pdf` | 666,517 | `c807df6b3512aaf1715cff88147367dd0313165520a7ee9a2bc9ae0dc6fbfa52` |
| `dobrushin_exposure_peeling_v1.tex` | 141,270 | `6e6734087cdfd33233f00a4127b13a2c2efbc3fedde8791f867ca1239deec05e` |
| `dobrushin_exposure_peeling_v1_source.zip` | 42,933 | `8846ac81bf147e03aabeb62db6cfe7472201978e67c9d371f5d744c1e501f156` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `92c79e5075b9f3f7d4c6feacd39877c8a9d88811d8dc2e7c0c873917a10044b8`) at **`2027-01-01 14:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `dobrushin_exposure_peeling_v1.pdf.tsr` certifies `dobrushin_exposure_peeling_v1.pdf` (SHA-256 `c807df6b3512aaf1715cff88147367dd0313165520a7ee9a2bc9ae0dc6fbfa52`) at **`2027-01-01 14:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `92c79e5075b9f3f7d4c6feacd39877c8a9d88811d8dc2e7c0c873917a10044b8`) — **Pending Bitcoin confirmation — submitted 2027-01-01 14:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `dobrushin_exposure_peeling_v1.pdf.ots` certifies `dobrushin_exposure_peeling_v1.pdf` (SHA-256 `c807df6b3512aaf1715cff88147367dd0313165520a7ee9a2bc9ae0dc6fbfa52`) — **Pending Bitcoin confirmation — submitted 2027-01-01 14:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25868102
- **GitHub:** https://github.com/david44hello/paper_dobrushin_exposure_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25868102`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_dobrushin_exposure_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_dobrushin_exposure_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_dobrushin_exposure_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `dobrushin_exposure_peeling_v1.pdf` and `dobrushin_exposure_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
