# Cryptographic Timestamp Proof — paper_real_speed_ergodic_sampling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_real_speed_ergodic_sampling (v1)`
- **Proof Package Generated:** `2027-01-02 04:23:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `32deeeca122d775fa1778841ef8bf2d8c7c49484262070097912d984cf1dfcea`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 04:23:08 UTC** (signed by DigiCert, serial `0xCECFCA1A2608B78BDA153B12ECA2DF5C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 04:23 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `real_speed_ergodic_sampling_v1.pdf` | 744,859 | `aa3ceb4355a195644226f947b8ca83b30ad7acc81cf8269d40446e5f8063823d` |
| `real_speed_ergodic_sampling_v1.tex` | 220,390 | `28c30150bd352999642cd6c623b7a3000db05c62d4dc129be007bb228bca24d2` |
| `real_speed_ergodic_sampling_v1_source.zip` | 74,636 | `8639c1a964465f1b9e78c4c01ef57eada86c489ed404eef417de5735f95226b7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `32deeeca122d775fa1778841ef8bf2d8c7c49484262070097912d984cf1dfcea`) at **`2027-01-02 04:23:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `real_speed_ergodic_sampling_v1.pdf.tsr` certifies `real_speed_ergodic_sampling_v1.pdf` (SHA-256 `aa3ceb4355a195644226f947b8ca83b30ad7acc81cf8269d40446e5f8063823d`) at **`2027-01-02 04:23:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `32deeeca122d775fa1778841ef8bf2d8c7c49484262070097912d984cf1dfcea`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:23 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `real_speed_ergodic_sampling_v1.pdf.ots` certifies `real_speed_ergodic_sampling_v1.pdf` (SHA-256 `aa3ceb4355a195644226f947b8ca83b30ad7acc81cf8269d40446e5f8063823d`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:23 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25888503
- **GitHub:** https://github.com/david44hello/paper_real_speed_ergodic_sampling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25888503`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_real_speed_ergodic_sampling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_real_speed_ergodic_sampling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_real_speed_ergodic_sampling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `real_speed_ergodic_sampling_v1.pdf` and `real_speed_ergodic_sampling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
