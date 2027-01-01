# Cryptographic Timestamp Proof — paper_unconditional_null_affine_sections (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_unconditional_null_affine_sections (v3)`
- **Proof Package Generated:** `2027-01-01 09:15:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6885d55c095eb0ca1fb1f858f99f009eb991ab322c7323bf860ec0b1cfc248f0`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 09:15:06 UTC** (signed by DigiCert, serial `0xF4DB28CAE99ADCFA3DD06C6B591B3FB2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 09:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `unconditional_null_affine_sections_v3.pdf` | 4,256,935 | `d7b0c9fccac7a34676e607d42ed990287c68973b0f50871656c8363bad5b0a9f` |
| `unconditional_null_affine_sections_v3.tex` | 2,086,322 | `aad744b721261ec32ac3ef4b1fa3bd058ba79485e9f687f478dc96a957a017c7` |
| `unconditional_null_affine_sections_v3_source.zip` | 691,432 | `bbcac5ecdf7f5dc9e882b2e5ae151f54f4492935db9ea47f935ed6fbff725a85` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6885d55c095eb0ca1fb1f858f99f009eb991ab322c7323bf860ec0b1cfc248f0`) at **`2027-01-01 09:15:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `unconditional_null_affine_sections_v3.pdf.tsr` certifies `unconditional_null_affine_sections_v3.pdf` (SHA-256 `d7b0c9fccac7a34676e607d42ed990287c68973b0f50871656c8363bad5b0a9f`) at **`2027-01-01 09:15:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6885d55c095eb0ca1fb1f858f99f009eb991ab322c7323bf860ec0b1cfc248f0`) — **Pending Bitcoin confirmation — submitted 2027-01-01 09:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `unconditional_null_affine_sections_v3.pdf.ots` certifies `unconditional_null_affine_sections_v3.pdf` (SHA-256 `d7b0c9fccac7a34676e607d42ed990287c68973b0f50871656c8363bad5b0a9f`) — **Pending Bitcoin confirmation — submitted 2027-01-01 09:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25862397
- **GitHub:** https://github.com/david44hello/paper_unconditional_null_affine_sections/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25862397`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_unconditional_null_affine_sections/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_unconditional_null_affine_sections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_unconditional_null_affine_sections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `unconditional_null_affine_sections_v3.pdf` and `unconditional_null_affine_sections_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
