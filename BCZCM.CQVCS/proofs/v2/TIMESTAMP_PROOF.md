# Cryptographic Timestamp Proof — paper_cube_local_maximizer_isotropic_constant (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cube_local_maximizer_isotropic_constant (v2)`
- **Proof Package Generated:** `2026-12-27 19:00:36 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8e1255a7b148b2ee4578ceb94248a32455529ff42ae03eb952fc644486ca502d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 19:00:30 UTC** (signed by DigiCert, serial `0xE281167346A9353F38ECA9CA417B39B8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 19:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cube_local_maximizer_isotropic_constant_v2.pdf` | 468,886 | `efa452fc420fb96c4e68cf13eceb4bb4710f69769bac0452a2e832aba4d0e779` |
| `cube_local_maximizer_isotropic_constant_v2.tex` | 61,996 | `316f1ae8b18bb87421b1ddf1a5631df4443dfe7bb76d1eacf4df9842a62e7ac6` |
| `cube_local_maximizer_isotropic_constant_v2_source.zip` | 22,909 | `f201f05fadd309f9342b2e0c290864464cb71412cead67a4dbd37863e7c831f7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8e1255a7b148b2ee4578ceb94248a32455529ff42ae03eb952fc644486ca502d`) at **`2026-12-27 19:00:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cube_local_maximizer_isotropic_constant_v2.pdf.tsr` certifies `cube_local_maximizer_isotropic_constant_v2.pdf` (SHA-256 `efa452fc420fb96c4e68cf13eceb4bb4710f69769bac0452a2e832aba4d0e779`) at **`2026-12-27 19:00:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8e1255a7b148b2ee4578ceb94248a32455529ff42ae03eb952fc644486ca502d`) — **Pending Bitcoin confirmation — submitted 2026-12-27 19:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cube_local_maximizer_isotropic_constant_v2.pdf.ots` certifies `cube_local_maximizer_isotropic_constant_v2.pdf` (SHA-256 `efa452fc420fb96c4e68cf13eceb4bb4710f69769bac0452a2e832aba4d0e779`) — **Pending Bitcoin confirmation — submitted 2026-12-27 19:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25695233
- **GitHub:** https://github.com/david44hello/paper_cube_local_maximizer_isotropic_constant/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25695233`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_cube_local_maximizer_isotropic_constant/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_cube_local_maximizer_isotropic_constant`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_cube_local_maximizer_isotropic_constant (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cube_local_maximizer_isotropic_constant_v2.pdf` and `cube_local_maximizer_isotropic_constant_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
