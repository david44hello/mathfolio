# Cryptographic Timestamp Proof — paper_kac_exponential_relaxation_without_chaos (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_kac_exponential_relaxation_without_chaos (v1)`
- **Proof Package Generated:** `2026-12-31 04:25:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d5c71254793fd6845223f734e7ecdade85a4b96a86a2fcefcc00be0849bf9004`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:25:08 UTC** (signed by DigiCert, serial `0xBE12C3382A359A3E9EA82D0BA944D1F2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `kac_exponential_relaxation_without_chaos_v1.pdf` | 918,115 | `3dd96c064072fb55097d11a20050d287be8dd90fb3a573520fcc667282ef66d7` |
| `kac_exponential_relaxation_without_chaos_v1.tex` | 259,321 | `8717bd66dbe5c17a36f465ba8b2dbcf8d1d991af2c9156015a75d94072adc59a` |
| `kac_exponential_relaxation_without_chaos_v1_source.zip` | 78,095 | `3ef67021d0c6c684ae9d4dbe80880fd1969b8d03913bba902b844636a3cc50d1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d5c71254793fd6845223f734e7ecdade85a4b96a86a2fcefcc00be0849bf9004`) at **`2026-12-31 04:25:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `kac_exponential_relaxation_without_chaos_v1.pdf.tsr` certifies `kac_exponential_relaxation_without_chaos_v1.pdf` (SHA-256 `3dd96c064072fb55097d11a20050d287be8dd90fb3a573520fcc667282ef66d7`) at **`2026-12-31 04:25:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d5c71254793fd6845223f734e7ecdade85a4b96a86a2fcefcc00be0849bf9004`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `kac_exponential_relaxation_without_chaos_v1.pdf.ots` certifies `kac_exponential_relaxation_without_chaos_v1.pdf` (SHA-256 `3dd96c064072fb55097d11a20050d287be8dd90fb3a573520fcc667282ef66d7`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821219
- **GitHub:** https://github.com/david44hello/paper_kac_exponential_relaxation_without_chaos/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821219`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_kac_exponential_relaxation_without_chaos/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_kac_exponential_relaxation_without_chaos`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_kac_exponential_relaxation_without_chaos (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `kac_exponential_relaxation_without_chaos_v1.pdf` and `kac_exponential_relaxation_without_chaos_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
