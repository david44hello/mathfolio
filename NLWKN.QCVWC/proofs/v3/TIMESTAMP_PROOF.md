# Cryptographic Timestamp Proof — paper_schur-van-der-waerden-upper-bounds (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_schur-van-der-waerden-upper-bounds (v3)`
- **Proof Package Generated:** `2026-12-31 15:30:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3ccf2c16254fb39930c6e8507af68d09931e0961d658d4bd25798d952163954c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 15:30:09 UTC** (signed by DigiCert, serial `0x31499BA10CF28801C0411FA3DB774EB7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 15:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `schur_van_der_waerden_upper_bounds_v3.pdf` | 469,171 | `370d4abccf5800b59dd57fd9be73c88f4f4261945098b60025962ba1e29cf763` |
| `schur_van_der_waerden_upper_bounds_v3.tex` | 54,393 | `16cb3f04bcc8c40a394a5185cea902aaa57b3c8ae9368831b58638ee5fc28eeb` |
| `schur_van_der_waerden_upper_bounds_v3_source.zip` | 19,496 | `c0f2699b89fc603431b4cdcdf2b99055ab3e111ba61817679475c8da540369ac` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3ccf2c16254fb39930c6e8507af68d09931e0961d658d4bd25798d952163954c`) at **`2026-12-31 15:30:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `schur_van_der_waerden_upper_bounds_v3.pdf.tsr` certifies `schur_van_der_waerden_upper_bounds_v3.pdf` (SHA-256 `370d4abccf5800b59dd57fd9be73c88f4f4261945098b60025962ba1e29cf763`) at **`2026-12-31 15:30:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3ccf2c16254fb39930c6e8507af68d09931e0961d658d4bd25798d952163954c`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `schur_van_der_waerden_upper_bounds_v3.pdf.ots` certifies `schur_van_der_waerden_upper_bounds_v3.pdf` (SHA-256 `370d4abccf5800b59dd57fd9be73c88f4f4261945098b60025962ba1e29cf763`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25838221
- **GitHub:** https://github.com/david44hello/paper_schur-van-der-waerden-upper-bounds/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25838221`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_schur-van-der-waerden-upper-bounds/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_schur-van-der-waerden-upper-bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_schur-van-der-waerden-upper-bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `schur_van_der_waerden_upper_bounds_v3.pdf` and `schur_van_der_waerden_upper_bounds_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
