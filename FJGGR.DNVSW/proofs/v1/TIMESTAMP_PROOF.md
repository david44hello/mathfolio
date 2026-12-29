# Cryptographic Timestamp Proof — paper_palindromic-van-der-waerden-3-30-threshold (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_palindromic-van-der-waerden-3-30-threshold (v1)`
- **Proof Package Generated:** `2026-12-29 09:06:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5c160adcaa04c5ba7547b896575ee4af1d85fdcff43fe18b99b6cb6509086d25`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:06:08 UTC** (signed by DigiCert, serial `0x388DAC80AE8D2A7F430BEEFB01DE9906`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:06 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `palindromic_vdw_3_30_threshold_v1.pdf` | 368,809 | `52e5aa2973f8abaa96d8d9b77ad0130fc6a064a921558576da1243adab3abe9e` |
| `palindromic_vdw_3_30_threshold_v1.tex` | 13,282 | `cf6f00a3bb816aa60ed926d59fa11de645c63cf868a9c13126c060dc5f3804cd` |
| `palindromic_vdw_3_30_threshold_v1_source.zip` | 5,679 | `955c24b6d805c09b281bbde7321bcd2adfdf45a23e8bfd9caf26a22832d86658` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5c160adcaa04c5ba7547b896575ee4af1d85fdcff43fe18b99b6cb6509086d25`) at **`2026-12-29 09:06:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `palindromic_vdw_3_30_threshold_v1.pdf.tsr` certifies `palindromic_vdw_3_30_threshold_v1.pdf` (SHA-256 `52e5aa2973f8abaa96d8d9b77ad0130fc6a064a921558576da1243adab3abe9e`) at **`2026-12-29 09:06:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5c160adcaa04c5ba7547b896575ee4af1d85fdcff43fe18b99b6cb6509086d25`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `palindromic_vdw_3_30_threshold_v1.pdf.ots` certifies `palindromic_vdw_3_30_threshold_v1.pdf` (SHA-256 `52e5aa2973f8abaa96d8d9b77ad0130fc6a064a921558576da1243adab3abe9e`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25735301
- **GitHub:** https://github.com/david44hello/paper_palindromic-van-der-waerden-3-30-threshold/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25735301`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_palindromic-van-der-waerden-3-30-threshold/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_palindromic-van-der-waerden-3-30-threshold`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_palindromic-van-der-waerden-3-30-threshold (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `palindromic_vdw_3_30_threshold_v1.pdf` and `palindromic_vdw_3_30_threshold_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
