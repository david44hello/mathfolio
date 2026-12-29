# Cryptographic Timestamp Proof — paper_schur-van-der-waerden-13-14 (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_schur-van-der-waerden-13-14 (v2)`
- **Proof Package Generated:** `2026-12-29 08:46:37 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5fa39aff5907699f732a58cd9278d9eda47e5d213851a771911e4af03354223a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 08:46:31 UTC** (signed by DigiCert, serial `0x6DD7F6AFBD5F14AA87120AD07640FB4F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 08:46 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `schur_van_der_waerden_13_14_v2.pdf` | 423,633 | `dd86a53dcbc4398deb6455a6bcbb5c2bdc5be3091c03821114b3dd1a9ae38305` |
| `schur_van_der_waerden_13_14_v2.tex` | 34,009 | `c8ebe05235ef9c7ac9ba2965ab4372dedf32070b0410af628bcd75d9f8a7f976` |
| `schur_van_der_waerden_13_14_v2_source.zip` | 13,411 | `a384452cadb4b4666fea70b4d1bdfa30a770e14a8f1c557d1514f172bed7160b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5fa39aff5907699f732a58cd9278d9eda47e5d213851a771911e4af03354223a`) at **`2026-12-29 08:46:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `schur_van_der_waerden_13_14_v2.pdf.tsr` certifies `schur_van_der_waerden_13_14_v2.pdf` (SHA-256 `dd86a53dcbc4398deb6455a6bcbb5c2bdc5be3091c03821114b3dd1a9ae38305`) at **`2026-12-29 08:46:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5fa39aff5907699f732a58cd9278d9eda47e5d213851a771911e4af03354223a`) — **Pending Bitcoin confirmation — submitted 2026-12-29 08:46 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `schur_van_der_waerden_13_14_v2.pdf.ots` certifies `schur_van_der_waerden_13_14_v2.pdf` (SHA-256 `dd86a53dcbc4398deb6455a6bcbb5c2bdc5be3091c03821114b3dd1a9ae38305`) — **Pending Bitcoin confirmation — submitted 2026-12-29 08:46 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25746341
- **GitHub:** https://github.com/david44hello/paper_schur-van-der-waerden-13-14/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25746341`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_schur-van-der-waerden-13-14/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_schur-van-der-waerden-13-14`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_schur-van-der-waerden-13-14 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `schur_van_der_waerden_13_14_v2.pdf` and `schur_van_der_waerden_13_14_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
