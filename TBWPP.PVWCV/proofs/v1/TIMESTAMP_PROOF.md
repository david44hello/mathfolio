# Cryptographic Timestamp Proof — paper_hadwiger_illumination_cube_sections (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_cube_sections (v1)`
- **Proof Package Generated:** `2026-12-29 05:35:36 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cbfe5e059178e4dd2bd65d3538819955501525634244af372500c7c4de6b54aa`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 05:35:26 UTC** (signed by DigiCert, serial `0xB5022C5057EA6391827A10887E7EBCBC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 05:35 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_cube_sections_v1.pdf` | 486,142 | `0262eaea022d1841fcae7a12324e1b5f4f85729e4705cdb51b865f94c0619e75` |
| `hadwiger_illumination_cube_sections_v1.tex` | 52,104 | `7d1e7e3be38ebb1c809d56612c5f7fbe573764f8833691a389e6e84f68c9234b` |
| `hadwiger_illumination_cube_sections_v1_source.zip` | 19,099 | `11831e5fc7e1d38965df9950c000814cb9a94693f7fbbcdc056134b5f4414e6d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cbfe5e059178e4dd2bd65d3538819955501525634244af372500c7c4de6b54aa`) at **`2026-12-29 05:35:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_cube_sections_v1.pdf.tsr` certifies `hadwiger_illumination_cube_sections_v1.pdf` (SHA-256 `0262eaea022d1841fcae7a12324e1b5f4f85729e4705cdb51b865f94c0619e75`) at **`2026-12-29 05:35:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cbfe5e059178e4dd2bd65d3538819955501525634244af372500c7c4de6b54aa`) — **Pending Bitcoin confirmation — submitted 2026-12-29 05:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_cube_sections_v1.pdf.ots` certifies `hadwiger_illumination_cube_sections_v1.pdf` (SHA-256 `0262eaea022d1841fcae7a12324e1b5f4f85729e4705cdb51b865f94c0619e75`) — **Pending Bitcoin confirmation — submitted 2026-12-29 05:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25739973
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_cube_sections/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25739973`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_cube_sections/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_cube_sections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_cube_sections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_cube_sections_v1.pdf` and `hadwiger_illumination_cube_sections_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
