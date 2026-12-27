# Cryptographic Timestamp Proof — paper_cube_total_variation_neighborhood_slicing (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cube_total_variation_neighborhood_slicing (v1)`
- **Proof Package Generated:** `2026-12-27 07:20:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `aaed5d363fae62782dd8a82e02311a65f893939189f43cfa4c79127fabdc936a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 07:20:21 UTC** (signed by DigiCert, serial `0x79393D37879816B64FD6C41958DF8B2E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 07:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cube_total_variation_neighborhood_slicing_v1.pdf` | 550,818 | `afb13ca885845bf61baf4c5dfaef2c39a14f2aa13466dd276ff86aea3501abfe` |
| `cube_total_variation_neighborhood_slicing_v1.tex` | 98,524 | `61f1edf5059f1465d42e63b792ffbfacc84d687aad95cd45b6f500e9b9bfee41` |
| `cube_total_variation_neighborhood_slicing_v1_source.zip` | 35,933 | `360e675046089afda6f87746056c374ff562292dab59e5b90ac87d41f1a589ba` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `aaed5d363fae62782dd8a82e02311a65f893939189f43cfa4c79127fabdc936a`) at **`2026-12-27 07:20:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cube_total_variation_neighborhood_slicing_v1.pdf.tsr` certifies `cube_total_variation_neighborhood_slicing_v1.pdf` (SHA-256 `afb13ca885845bf61baf4c5dfaef2c39a14f2aa13466dd276ff86aea3501abfe`) at **`2026-12-27 07:20:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `aaed5d363fae62782dd8a82e02311a65f893939189f43cfa4c79127fabdc936a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cube_total_variation_neighborhood_slicing_v1.pdf.ots` certifies `cube_total_variation_neighborhood_slicing_v1.pdf` (SHA-256 `afb13ca885845bf61baf4c5dfaef2c39a14f2aa13466dd276ff86aea3501abfe`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25678434
- **GitHub:** https://github.com/david44hello/paper_cube_total_variation_neighborhood_slicing/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25678434`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_cube_total_variation_neighborhood_slicing/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_cube_total_variation_neighborhood_slicing`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_cube_total_variation_neighborhood_slicing (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cube_total_variation_neighborhood_slicing_v1.pdf` and `cube_total_variation_neighborhood_slicing_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
