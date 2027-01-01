# Cryptographic Timestamp Proof — paper_carlsson_constant_rank_quadratic_syzygy (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_constant_rank_quadratic_syzygy (v1)`
- **Proof Package Generated:** `2027-01-01 23:45:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7bde12928f21b27c888eaea9c61dff36b5b8450a59c5458dda1a5139458d1435`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 23:45:07 UTC** (signed by DigiCert, serial `0x4181F1896617686EDFFE4A8F4FA994BC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 23:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_constant_rank_quadratic_syzygy_v1.pdf` | 647,855 | `92d555c4c1f526ba4ac778ea9688cfecd396553b92503d5f615a24347bb9a407` |
| `carlsson_constant_rank_quadratic_syzygy_v1.tex` | 100,720 | `09dd66e150fdda04d4031e158a5a637d4efa4a29cd7bc09c607620c3d25819ea` |
| `carlsson_constant_rank_quadratic_syzygy_v1_source.zip` | 30,023 | `4a5981e13ba969a83160143791a3193e557fe0a1444fc259cce546a8f78c9225` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7bde12928f21b27c888eaea9c61dff36b5b8450a59c5458dda1a5139458d1435`) at **`2027-01-01 23:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_constant_rank_quadratic_syzygy_v1.pdf.tsr` certifies `carlsson_constant_rank_quadratic_syzygy_v1.pdf` (SHA-256 `92d555c4c1f526ba4ac778ea9688cfecd396553b92503d5f615a24347bb9a407`) at **`2027-01-01 23:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7bde12928f21b27c888eaea9c61dff36b5b8450a59c5458dda1a5139458d1435`) — **Pending Bitcoin confirmation — submitted 2027-01-01 23:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_constant_rank_quadratic_syzygy_v1.pdf.ots` certifies `carlsson_constant_rank_quadratic_syzygy_v1.pdf` (SHA-256 `92d555c4c1f526ba4ac778ea9688cfecd396553b92503d5f615a24347bb9a407`) — **Pending Bitcoin confirmation — submitted 2027-01-01 23:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25882311
- **GitHub:** https://github.com/david44hello/paper_carlsson_constant_rank_quadratic_syzygy/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25882311`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_constant_rank_quadratic_syzygy/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_constant_rank_quadratic_syzygy`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_constant_rank_quadratic_syzygy (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_constant_rank_quadratic_syzygy_v1.pdf` and `carlsson_constant_rank_quadratic_syzygy_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
