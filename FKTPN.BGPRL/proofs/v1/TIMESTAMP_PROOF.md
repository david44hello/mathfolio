# Cryptographic Timestamp Proof — paper_d4_arithmetic_spectra_and_finer_grids (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_d4_arithmetic_spectra_and_finer_grids (v1)`
- **Proof Package Generated:** `2026-12-30 04:25:17 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6a227bda8c020612cc717d11e2835dca108fac0a117d7a594ce547b26858378b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 04:25:10 UTC** (signed by DigiCert, serial `0xA5DB086CAC2690DBDFD5D60D01D36060`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 04:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `d4_arithmetic_spectra_and_finer_grids_v1.pdf` | 2,048,306 | `e4868225f80fd4e2655d5480851b0a7f79a1129efca2c736645b827e02e6c504` |
| `d4_arithmetic_spectra_and_finer_grids_v1.tex` | 949,970 | `071d3c6fb1634a733fedd1f5619269060c1114ed6e169810ec6d9c7420285938` |
| `d4_arithmetic_spectra_and_finer_grids_v1_source.zip` | 326,285 | `f952f3920e492c8a89ecbedcc9f7ac0cba2d95a6bab16fbd48a41d6c1a1f1280` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6a227bda8c020612cc717d11e2835dca108fac0a117d7a594ce547b26858378b`) at **`2026-12-30 04:25:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `d4_arithmetic_spectra_and_finer_grids_v1.pdf.tsr` certifies `d4_arithmetic_spectra_and_finer_grids_v1.pdf` (SHA-256 `e4868225f80fd4e2655d5480851b0a7f79a1129efca2c736645b827e02e6c504`) at **`2026-12-30 04:25:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6a227bda8c020612cc717d11e2835dca108fac0a117d7a594ce547b26858378b`) — **Pending Bitcoin confirmation — submitted 2026-12-30 04:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `d4_arithmetic_spectra_and_finer_grids_v1.pdf.ots` certifies `d4_arithmetic_spectra_and_finer_grids_v1.pdf` (SHA-256 `e4868225f80fd4e2655d5480851b0a7f79a1129efca2c736645b827e02e6c504`) — **Pending Bitcoin confirmation — submitted 2026-12-30 04:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771904
- **GitHub:** https://github.com/david44hello/paper_d4_arithmetic_spectra_and_finer_grids/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771904`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_d4_arithmetic_spectra_and_finer_grids/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_d4_arithmetic_spectra_and_finer_grids`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_d4_arithmetic_spectra_and_finer_grids (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `d4_arithmetic_spectra_and_finer_grids_v1.pdf` and `d4_arithmetic_spectra_and_finer_grids_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
