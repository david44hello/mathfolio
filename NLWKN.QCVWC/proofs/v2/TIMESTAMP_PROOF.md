# Cryptographic Timestamp Proof — paper_schur-van-der-waerden-upper-bounds (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_schur-van-der-waerden-upper-bounds (v2)`
- **Proof Package Generated:** `2026-12-30 20:00:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `94d258d7a5e2cb957546e7992767bfe4774d4785710617ddefc344f87500908c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 20:00:08 UTC** (signed by DigiCert, serial `0xD0C1137F9DDB796E34591EBD53E471BA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 20:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `schur_van_der_waerden_upper_bounds_v2.pdf` | 431,030 | `38f789f334e34c60ceb0f729e37d28db053105974b7aa139499ba106fa8a6321` |
| `schur_van_der_waerden_upper_bounds_v2.tex` | 40,474 | `cdf5204728d816da6a252ded866e67da97034790a540553a954cd1708d5abd9f` |
| `schur_van_der_waerden_upper_bounds_v2_source.zip` | 15,157 | `ae0e0c96eb60306cbc0a2ab1f4a0f1f8cf75203f096e81b6ae2f73d33f055deb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `94d258d7a5e2cb957546e7992767bfe4774d4785710617ddefc344f87500908c`) at **`2026-12-30 20:00:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `schur_van_der_waerden_upper_bounds_v2.pdf.tsr` certifies `schur_van_der_waerden_upper_bounds_v2.pdf` (SHA-256 `38f789f334e34c60ceb0f729e37d28db053105974b7aa139499ba106fa8a6321`) at **`2026-12-30 20:00:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `94d258d7a5e2cb957546e7992767bfe4774d4785710617ddefc344f87500908c`) — **Pending Bitcoin confirmation — submitted 2026-12-30 20:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `schur_van_der_waerden_upper_bounds_v2.pdf.ots` certifies `schur_van_der_waerden_upper_bounds_v2.pdf` (SHA-256 `38f789f334e34c60ceb0f729e37d28db053105974b7aa139499ba106fa8a6321`) — **Pending Bitcoin confirmation — submitted 2026-12-30 20:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25806074
- **GitHub:** https://github.com/david44hello/paper_schur-van-der-waerden-upper-bounds/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25806074`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_schur-van-der-waerden-upper-bounds/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_schur-van-der-waerden-upper-bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_schur-van-der-waerden-upper-bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `schur_van_der_waerden_upper_bounds_v2.pdf` and `schur_van_der_waerden_upper_bounds_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
