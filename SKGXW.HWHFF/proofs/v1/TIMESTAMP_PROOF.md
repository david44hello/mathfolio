# Cryptographic Timestamp Proof — paper_mls_finiteness_holder_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_mls_finiteness_holder_bounds (v1)`
- **Proof Package Generated:** `2027-01-01 07:20:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3ba109b2905496629586a35ea90c2c25399abcd70aae8738ede21fb00863cf50`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 07:20:07 UTC** (signed by DigiCert, serial `0xC795D2BAB1AAD154F478547AAB0DFBD6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 07:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `mls_finiteness_holder_bounds_v1.pdf` | 523,012 | `9c3a2290b61d81e73c509e16d7b9e32593f08abe0496303cb90e35c73be7769b` |
| `mls_finiteness_holder_bounds_v1.tex` | 86,482 | `89c34099268dc2f118094893e7bff361b6d0bc055ed1fd481c798ac7da5f1799` |
| `mls_finiteness_holder_bounds_v1_source.zip` | 27,408 | `fca4945a0a007c8a7f87f9dc78fd16711f115ca5e14ca0b0edbec5f8d8d8c37e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3ba109b2905496629586a35ea90c2c25399abcd70aae8738ede21fb00863cf50`) at **`2027-01-01 07:20:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `mls_finiteness_holder_bounds_v1.pdf.tsr` certifies `mls_finiteness_holder_bounds_v1.pdf` (SHA-256 `9c3a2290b61d81e73c509e16d7b9e32593f08abe0496303cb90e35c73be7769b`) at **`2027-01-01 07:20:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3ba109b2905496629586a35ea90c2c25399abcd70aae8738ede21fb00863cf50`) — **Pending Bitcoin confirmation — submitted 2027-01-01 07:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `mls_finiteness_holder_bounds_v1.pdf.ots` certifies `mls_finiteness_holder_bounds_v1.pdf` (SHA-256 `9c3a2290b61d81e73c509e16d7b9e32593f08abe0496303cb90e35c73be7769b`) — **Pending Bitcoin confirmation — submitted 2027-01-01 07:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25859673
- **GitHub:** https://github.com/david44hello/paper_mls_finiteness_holder_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25859673`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_mls_finiteness_holder_bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_mls_finiteness_holder_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_mls_finiteness_holder_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `mls_finiteness_holder_bounds_v1.pdf` and `mls_finiteness_holder_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
