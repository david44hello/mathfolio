# Cryptographic Timestamp Proof — paper_schur-van-der-waerden-13-14 (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_schur-van-der-waerden-13-14 (v1)`
- **Proof Package Generated:** `2026-12-27 17:45:59 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9102e82d000e4ef159b3a968a12241592eb6cff02b3087393e142042d9c86bb7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 17:45:53 UTC** (signed by DigiCert, serial `0xADEDF62325011F095E3BD05BB9BE657F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 17:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `schur_van_der_waerden_13_14_v1.pdf` | 402,484 | `4e1e13db1edfcea93ffdf7e00acfcded48f0513dbd35d26a83f8121dcf9a1214` |
| `schur_van_der_waerden_13_14_v1.tex` | 22,042 | `38df4f21389cf8e10308997a19cfde3d4a553e0a24360810a7fa42231b0bba7d` |
| `schur_van_der_waerden_13_14_v1_source.zip` | 9,381 | `f1c5a3eb124005a53fcca9e29b477ec41ebbb8badffba2707d5a044592da323c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9102e82d000e4ef159b3a968a12241592eb6cff02b3087393e142042d9c86bb7`) at **`2026-12-27 17:45:53 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `schur_van_der_waerden_13_14_v1.pdf.tsr` certifies `schur_van_der_waerden_13_14_v1.pdf` (SHA-256 `4e1e13db1edfcea93ffdf7e00acfcded48f0513dbd35d26a83f8121dcf9a1214`) at **`2026-12-27 17:45:53 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9102e82d000e4ef159b3a968a12241592eb6cff02b3087393e142042d9c86bb7`) — **Pending Bitcoin confirmation — submitted 2026-12-27 17:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `schur_van_der_waerden_13_14_v1.pdf.ots` certifies `schur_van_der_waerden_13_14_v1.pdf` (SHA-256 `4e1e13db1edfcea93ffdf7e00acfcded48f0513dbd35d26a83f8121dcf9a1214`) — **Pending Bitcoin confirmation — submitted 2026-12-27 17:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25693339
- **GitHub:** https://github.com/david44hello/paper_schur-van-der-waerden-13-14/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25693339`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_schur-van-der-waerden-13-14/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_schur-van-der-waerden-13-14`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_schur-van-der-waerden-13-14 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `schur_van_der_waerden_13_14_v1.pdf` and `schur_van_der_waerden_13_14_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
