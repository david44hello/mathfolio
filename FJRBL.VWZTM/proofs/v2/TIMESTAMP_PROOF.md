# Cryptographic Timestamp Proof — paper_axial_dipole_dynamo_bounds (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_axial_dipole_dynamo_bounds (v2)`
- **Proof Package Generated:** `2026-12-30 12:37:21 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `27e1bc3ebd66c23991c4ca2d2ab50335618af71b92e6d1ec3b8f2d4e6576a687`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 12:37:15 UTC** (signed by DigiCert, serial `0x6E7C70AD984AA1E817321FE4B100CF68`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 12:37 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `axial_dipole_dynamo_bounds_v2.pdf` | 982,672 | `88c56d3d9469399bca7f67ea68c72174d4a885eadfb85e522342e31accffa75f` |
| `axial_dipole_dynamo_bounds_v2.tex` | 191,976 | `e92c632da490d04205599badef9de61bacb3d7c0bf7e880ae355cf7ee7cf06df` |
| `axial_dipole_dynamo_bounds_v2_source.zip` | 184,638 | `347750383ab02a86b386178c6b45a70ceee4b9359115b7c3c4b4f897302fc6bd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `27e1bc3ebd66c23991c4ca2d2ab50335618af71b92e6d1ec3b8f2d4e6576a687`) at **`2026-12-30 12:37:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `axial_dipole_dynamo_bounds_v2.pdf.tsr` certifies `axial_dipole_dynamo_bounds_v2.pdf` (SHA-256 `88c56d3d9469399bca7f67ea68c72174d4a885eadfb85e522342e31accffa75f`) at **`2026-12-30 12:37:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `27e1bc3ebd66c23991c4ca2d2ab50335618af71b92e6d1ec3b8f2d4e6576a687`) — **Pending Bitcoin confirmation — submitted 2026-12-30 12:37 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `axial_dipole_dynamo_bounds_v2.pdf.ots` certifies `axial_dipole_dynamo_bounds_v2.pdf` (SHA-256 `88c56d3d9469399bca7f67ea68c72174d4a885eadfb85e522342e31accffa75f`) — **Pending Bitcoin confirmation — submitted 2026-12-30 12:37 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25790842
- **GitHub:** https://github.com/david44hello/paper_axial_dipole_dynamo_bounds/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25790842`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_axial_dipole_dynamo_bounds/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_axial_dipole_dynamo_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_axial_dipole_dynamo_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `axial_dipole_dynamo_bounds_v2.pdf` and `axial_dipole_dynamo_bounds_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
