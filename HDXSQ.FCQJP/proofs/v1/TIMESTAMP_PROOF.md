# Cryptographic Timestamp Proof — paper_covariance_matching_near_cube (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_covariance_matching_near_cube (v1)`
- **Proof Package Generated:** `2026-12-27 07:50:39 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9dc31dc9269a4a1724d9a381ba93fda491241a92102ad5937384210bf06f6b1d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 07:50:33 UTC** (signed by DigiCert, serial `0x5BEC51496D9A1388E3B0FFADB28E6DE7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 07:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `covariance_matching_near_cube_v1.pdf` | 659,687 | `54169614d1eef21428482699279a9db6c02f3809a9bd0390e7158cd105d920d6` |
| `covariance_matching_near_cube_v1.tex` | 147,483 | `69bb0321f49f4e78a53b3643a4afdeafa157c283ff5f9f106a951bc06a9c686f` |
| `covariance_matching_near_cube_v1_source.zip` | 50,987 | `c26db790d064b26a945422267e3c8eaa9bae2f4f6fa86a63ac58e11dc38f27ef` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9dc31dc9269a4a1724d9a381ba93fda491241a92102ad5937384210bf06f6b1d`) at **`2026-12-27 07:50:33 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `covariance_matching_near_cube_v1.pdf.tsr` certifies `covariance_matching_near_cube_v1.pdf` (SHA-256 `54169614d1eef21428482699279a9db6c02f3809a9bd0390e7158cd105d920d6`) at **`2026-12-27 07:50:33 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9dc31dc9269a4a1724d9a381ba93fda491241a92102ad5937384210bf06f6b1d`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `covariance_matching_near_cube_v1.pdf.ots` certifies `covariance_matching_near_cube_v1.pdf` (SHA-256 `54169614d1eef21428482699279a9db6c02f3809a9bd0390e7158cd105d920d6`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25678900
- **GitHub:** https://github.com/david44hello/paper_covariance_matching_near_cube/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25678900`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_covariance_matching_near_cube/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_covariance_matching_near_cube`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_covariance_matching_near_cube (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `covariance_matching_near_cube_v1.pdf` and `covariance_matching_near_cube_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
