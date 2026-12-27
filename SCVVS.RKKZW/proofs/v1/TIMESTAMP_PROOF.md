# Cryptographic Timestamp Proof — paper_block_maxima_cube_slicing (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_block_maxima_cube_slicing (v1)`
- **Proof Package Generated:** `2026-12-27 19:50:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `66ddf86588fbd7ae78537ee163a22af7db82314789a65445584640747cd2cc74`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 19:50:24 UTC** (signed by DigiCert, serial `0x51D8F92890383CFC7AF9546307F7F84A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 19:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `block_maxima_cube_slicing_v1.pdf` | 468,457 | `6b5fa8961fc4fa3c7dd9c72b1566a21c86fcec037123ac4b246d765ac58d2c11` |
| `block_maxima_cube_slicing_v1.tex` | 64,028 | `9785d60878224038aebdb91b7bea422bf4ea0eb0da3f96130fefe285210a71b0` |
| `block_maxima_cube_slicing_v1_source.zip` | 23,256 | `a3c88eadc64bef517a5d95851af344e807fadabec288ad4da7515580ac3dbc20` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `66ddf86588fbd7ae78537ee163a22af7db82314789a65445584640747cd2cc74`) at **`2026-12-27 19:50:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `block_maxima_cube_slicing_v1.pdf.tsr` certifies `block_maxima_cube_slicing_v1.pdf` (SHA-256 `6b5fa8961fc4fa3c7dd9c72b1566a21c86fcec037123ac4b246d765ac58d2c11`) at **`2026-12-27 19:50:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `66ddf86588fbd7ae78537ee163a22af7db82314789a65445584640747cd2cc74`) — **Pending Bitcoin confirmation — submitted 2026-12-27 19:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `block_maxima_cube_slicing_v1.pdf.ots` certifies `block_maxima_cube_slicing_v1.pdf` (SHA-256 `6b5fa8961fc4fa3c7dd9c72b1566a21c86fcec037123ac4b246d765ac58d2c11`) — **Pending Bitcoin confirmation — submitted 2026-12-27 19:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25696097
- **GitHub:** https://github.com/david44hello/paper_block_maxima_cube_slicing/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25696097`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_block_maxima_cube_slicing/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_block_maxima_cube_slicing`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_block_maxima_cube_slicing (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `block_maxima_cube_slicing_v1.pdf` and `block_maxima_cube_slicing_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
