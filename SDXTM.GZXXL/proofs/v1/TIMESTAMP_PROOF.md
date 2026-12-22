# Cryptographic Timestamp Proof — paper_michael-simon-sobolev-projection-bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_michael-simon-sobolev-projection-bounds (v1)`
- **Proof Package Generated:** `2026-12-22 10:31:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7d1267b0b2766ca4e2941da8a5dc0254a59a8448a62eeb2fb1d2e1e417107b1b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-22 10:31:07 UTC** (signed by DigiCert, serial `0x94B309277C092A57A5AD0BBA3D655AD6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-22 10:31 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `michael-simon-sobolev-projection-bounds_v1.pdf` | 1,192,651 | `cb76fea4121e037adade00eb5ec300b724dcdd5af43d1992f128c65cc24480fa` |
| `michael-simon-sobolev-projection-bounds_v1.tex` | 7,376 | `cba3f24042cd0cebf73864cfc8430311cb4816fd898bf2b1cde9c774e8d50c07` |
| `michael-simon-sobolev-projection-bounds_v1_source.zip` | 157,771 | `fbd6827f8b41f30ec1e1e9000c31ff4b6cb47297c03c90be21cb443c2040493d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7d1267b0b2766ca4e2941da8a5dc0254a59a8448a62eeb2fb1d2e1e417107b1b`) at **`2026-12-22 10:31:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `michael-simon-sobolev-projection-bounds_v1.pdf.tsr` certifies `michael-simon-sobolev-projection-bounds_v1.pdf` (SHA-256 `cb76fea4121e037adade00eb5ec300b724dcdd5af43d1992f128c65cc24480fa`) at **`2026-12-22 10:31:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7d1267b0b2766ca4e2941da8a5dc0254a59a8448a62eeb2fb1d2e1e417107b1b`) — **Pending Bitcoin confirmation — submitted 2026-12-22 10:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `michael-simon-sobolev-projection-bounds_v1.pdf.ots` certifies `michael-simon-sobolev-projection-bounds_v1.pdf` (SHA-256 `cb76fea4121e037adade00eb5ec300b724dcdd5af43d1992f128c65cc24480fa`) — **Pending Bitcoin confirmation — submitted 2026-12-22 10:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25522576
- **GitHub:** https://github.com/david44hello/paper_michael-simon-sobolev-projection-bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25522576`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_michael-simon-sobolev-projection-bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_michael-simon-sobolev-projection-bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_michael-simon-sobolev-projection-bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `michael-simon-sobolev-projection-bounds_v1.pdf` and `michael-simon-sobolev-projection-bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
