# Cryptographic Timestamp Proof — paper_long_coordinate_sections_cube_slicing (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_long_coordinate_sections_cube_slicing (v1)`
- **Proof Package Generated:** `2026-12-27 19:35:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `323e8683e211468509a0c2328cb74acc6fbf03ec262b4faeabae8dec14ed49b5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 19:35:24 UTC** (signed by DigiCert, serial `0xBBD6E892F591254B9DA6BEAF571D3611`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 19:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `long_coordinate_sections_cube_slicing_v1.pdf` | 467,189 | `90483c4f433eb2b071b652dff0f3c3a574438dd6ea3609f314e9c8eff60d60d9` |
| `long_coordinate_sections_cube_slicing_v1.tex` | 65,093 | `76fad991c84af192593004e1c19754e1d30d9e0677f4e0f11d055da0813d2ecb` |
| `long_coordinate_sections_cube_slicing_v1_source.zip` | 23,726 | `384dd724c2ef2c6fe00dc094fafd2571c3f41e982d4a3d34e07420098667b63a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `323e8683e211468509a0c2328cb74acc6fbf03ec262b4faeabae8dec14ed49b5`) at **`2026-12-27 19:35:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `long_coordinate_sections_cube_slicing_v1.pdf.tsr` certifies `long_coordinate_sections_cube_slicing_v1.pdf` (SHA-256 `90483c4f433eb2b071b652dff0f3c3a574438dd6ea3609f314e9c8eff60d60d9`) at **`2026-12-27 19:35:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `323e8683e211468509a0c2328cb74acc6fbf03ec262b4faeabae8dec14ed49b5`) — **Pending Bitcoin confirmation — submitted 2026-12-27 19:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `long_coordinate_sections_cube_slicing_v1.pdf.ots` certifies `long_coordinate_sections_cube_slicing_v1.pdf` (SHA-256 `90483c4f433eb2b071b652dff0f3c3a574438dd6ea3609f314e9c8eff60d60d9`) — **Pending Bitcoin confirmation — submitted 2026-12-27 19:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25695673
- **GitHub:** https://github.com/david44hello/paper_long_coordinate_sections_cube_slicing/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25695673`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_long_coordinate_sections_cube_slicing/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_long_coordinate_sections_cube_slicing`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_long_coordinate_sections_cube_slicing (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `long_coordinate_sections_cube_slicing_v1.pdf` and `long_coordinate_sections_cube_slicing_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
