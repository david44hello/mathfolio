# Cryptographic Timestamp Proof — paper_conditional_squares_sign_fields (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_conditional_squares_sign_fields (v1)`
- **Proof Package Generated:** `2027-01-02 04:15:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1a31d1c8da0e1c91dda992063ca357d8edb0359077664262e51e00975bcb6468`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 04:15:08 UTC** (signed by DigiCert, serial `0x8102AE6AF3F6E9D5389207EC9B359C81`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 04:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `conditional_squares_sign_fields_v1.pdf` | 830,939 | `ca851e921f940187c2cf9160e07182a12f002d82d60f30ca4e1994566295efb3` |
| `conditional_squares_sign_fields_v1.tex` | 293,154 | `feb8f2ec8e5eefaae5186f75042a4699f1b4abdb0372e6fe076cef732d1fd514` |
| `conditional_squares_sign_fields_v1_source.zip` | 97,212 | `94966268db05cbef12f7f4772f3fa5fa4d76182887906e664689a05d2b7effee` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1a31d1c8da0e1c91dda992063ca357d8edb0359077664262e51e00975bcb6468`) at **`2027-01-02 04:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `conditional_squares_sign_fields_v1.pdf.tsr` certifies `conditional_squares_sign_fields_v1.pdf` (SHA-256 `ca851e921f940187c2cf9160e07182a12f002d82d60f30ca4e1994566295efb3`) at **`2027-01-02 04:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1a31d1c8da0e1c91dda992063ca357d8edb0359077664262e51e00975bcb6468`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `conditional_squares_sign_fields_v1.pdf.ots` certifies `conditional_squares_sign_fields_v1.pdf` (SHA-256 `ca851e921f940187c2cf9160e07182a12f002d82d60f30ca4e1994566295efb3`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886470
- **GitHub:** https://github.com/david44hello/paper_conditional_squares_sign_fields/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886470`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_conditional_squares_sign_fields/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_conditional_squares_sign_fields`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_conditional_squares_sign_fields (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `conditional_squares_sign_fields_v1.pdf` and `conditional_squares_sign_fields_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
