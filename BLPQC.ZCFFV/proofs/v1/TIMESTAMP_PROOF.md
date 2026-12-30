# Cryptographic Timestamp Proof — paper_lensing_hubble_constant (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_lensing_hubble_constant (v1)`
- **Proof Package Generated:** `2026-12-30 09:05:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8c0fe21b7374888775388c30e28cd38949653b1eb87c9fdedf35cc2653a6f6f7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 09:05:17 UTC** (signed by DigiCert, serial `0xFBC9E717940701FB50749F87316AC814`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 09:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `lensing_hubble_constant_v1.pdf` | 616,725 | `4b5e60b33b17faa91568a134aabeebe565588d362f1d20d5552e55145c447e7b` |
| `lensing_hubble_constant_v1.tex` | 123,854 | `1adad795ff0dfc57bf36229e81e17570599b5e42d0182a6e32d4b6c836b6d25c` |
| `lensing_hubble_constant_v1_source.zip` | 72,743 | `ecec5e5a0267f0c9f2e803ce8f885aeff5f39b19cded344fad786178cc9bf218` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8c0fe21b7374888775388c30e28cd38949653b1eb87c9fdedf35cc2653a6f6f7`) at **`2026-12-30 09:05:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `lensing_hubble_constant_v1.pdf.tsr` certifies `lensing_hubble_constant_v1.pdf` (SHA-256 `4b5e60b33b17faa91568a134aabeebe565588d362f1d20d5552e55145c447e7b`) at **`2026-12-30 09:05:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8c0fe21b7374888775388c30e28cd38949653b1eb87c9fdedf35cc2653a6f6f7`) — **Pending Bitcoin confirmation — submitted 2026-12-30 09:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `lensing_hubble_constant_v1.pdf.ots` certifies `lensing_hubble_constant_v1.pdf` (SHA-256 `4b5e60b33b17faa91568a134aabeebe565588d362f1d20d5552e55145c447e7b`) — **Pending Bitcoin confirmation — submitted 2026-12-30 09:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25783076
- **GitHub:** https://github.com/david44hello/paper_lensing_hubble_constant/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25783076`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_lensing_hubble_constant/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_lensing_hubble_constant`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_lensing_hubble_constant (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `lensing_hubble_constant_v1.pdf` and `lensing_hubble_constant_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
