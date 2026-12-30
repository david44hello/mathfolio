# Cryptographic Timestamp Proof — paper_null_affine_sections_dimension_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_null_affine_sections_dimension_bounds (v1)`
- **Proof Package Generated:** `2026-12-30 03:53:48 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b66019ccccf0c0d7a32b5b79f07d5fb641b5658455a58e53c96d6e1b28acc5fb`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 03:53:42 UTC** (signed by DigiCert, serial `0x868964F4739B5CDFA71E36F693B2BDED`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 03:53 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `null_affine_sections_dimension_bounds_v1.pdf` | 2,481,054 | `0f3c153fef790448c5ff284f1f25ed5de3ef899175500057e6382d4beed591cc` |
| `null_affine_sections_dimension_bounds_v1.tex` | 1,143,046 | `ccd5ffd07653b9964729a791a78eca1141de98e466a61163136a5324b97c4637` |
| `null_affine_sections_dimension_bounds_v1_source.zip` | 376,194 | `8a48f73a636131f12c44791e9cb12cc64465ca5568ac7a442ad04c2f0448b464` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b66019ccccf0c0d7a32b5b79f07d5fb641b5658455a58e53c96d6e1b28acc5fb`) at **`2026-12-30 03:53:42 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `null_affine_sections_dimension_bounds_v1.pdf.tsr` certifies `null_affine_sections_dimension_bounds_v1.pdf` (SHA-256 `0f3c153fef790448c5ff284f1f25ed5de3ef899175500057e6382d4beed591cc`) at **`2026-12-30 03:53:42 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b66019ccccf0c0d7a32b5b79f07d5fb641b5658455a58e53c96d6e1b28acc5fb`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:53 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `null_affine_sections_dimension_bounds_v1.pdf.ots` certifies `null_affine_sections_dimension_bounds_v1.pdf` (SHA-256 `0f3c153fef790448c5ff284f1f25ed5de3ef899175500057e6382d4beed591cc`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:53 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25775478
- **GitHub:** https://github.com/david44hello/paper_null_affine_sections_dimension_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25775478`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_null_affine_sections_dimension_bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_null_affine_sections_dimension_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_null_affine_sections_dimension_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `null_affine_sections_dimension_bounds_v1.pdf` and `null_affine_sections_dimension_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
