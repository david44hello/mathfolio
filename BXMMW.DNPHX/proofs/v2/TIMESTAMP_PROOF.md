# Cryptographic Timestamp Proof — paper_sharp_order_concentration_vertical_projections (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_sharp_order_concentration_vertical_projections (v2)`
- **Proof Package Generated:** `2026-12-28 02:25:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c0b1972340153023d784408a351802de3fde147cc46c1320280747d3d76c10d5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 02:25:21 UTC** (signed by DigiCert, serial `0x2FF63910F4ED7D7959C7D1AEDD5A48B5`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 02:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `sharp_order_concentration_vertical_projections_v2.pdf` | 387,513 | `8f3866d4a3e4cb2ab3dcc1d765f3cc7329ed4bfc63f8fcfb58ef0cfe20b6e426` |
| `sharp_order_concentration_vertical_projections_v2.tex` | 33,037 | `d88b478701964e54ff95c656cecd7627e89a0b574304e8dde6a0047b7d9b82c2` |
| `sharp_order_concentration_vertical_projections_v2_source.zip` | 13,255 | `d02fcaf2aa95b13109178ff15feb6be77591221b378deeb821f9a5f19c50c332` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c0b1972340153023d784408a351802de3fde147cc46c1320280747d3d76c10d5`) at **`2026-12-28 02:25:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `sharp_order_concentration_vertical_projections_v2.pdf.tsr` certifies `sharp_order_concentration_vertical_projections_v2.pdf` (SHA-256 `8f3866d4a3e4cb2ab3dcc1d765f3cc7329ed4bfc63f8fcfb58ef0cfe20b6e426`) at **`2026-12-28 02:25:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c0b1972340153023d784408a351802de3fde147cc46c1320280747d3d76c10d5`) — **Pending Bitcoin confirmation — submitted 2026-12-28 02:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `sharp_order_concentration_vertical_projections_v2.pdf.ots` certifies `sharp_order_concentration_vertical_projections_v2.pdf` (SHA-256 `8f3866d4a3e4cb2ab3dcc1d765f3cc7329ed4bfc63f8fcfb58ef0cfe20b6e426`) — **Pending Bitcoin confirmation — submitted 2026-12-28 02:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25702769
- **GitHub:** https://github.com/david44hello/paper_sharp_order_concentration_vertical_projections/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25702769`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_sharp_order_concentration_vertical_projections/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_sharp_order_concentration_vertical_projections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_sharp_order_concentration_vertical_projections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `sharp_order_concentration_vertical_projections_v2.pdf` and `sharp_order_concentration_vertical_projections_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
