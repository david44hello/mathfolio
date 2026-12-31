# Cryptographic Timestamp Proof — paper_rainbow_matchings_cyclic_packings (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_rainbow_matchings_cyclic_packings (v1)`
- **Proof Package Generated:** `2026-12-31 04:40:43 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d3f42b5d1b66a3f8e6539b162d8334b813707cd5071ff17f34610ac95de93a53`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:40:37 UTC** (signed by DigiCert, serial `0xC57EDC4D8AE75F5D8B5A356865CF526C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `rainbow_matchings_cyclic_packings_v1.pdf` | 470,610 | `3ef5c990739ff83f3ff04c39119137b009e83634cf6ff4671f690b24d9b5cba2` |
| `rainbow_matchings_cyclic_packings_v1.tex` | 93,442 | `55d57bda097ce9c6db7f28a8e562ffb2588efb36a1d5de7aa257beb0731b0494` |
| `rainbow_matchings_cyclic_packings_v1_source.zip` | 30,370 | `45b37466b8ea3f115ec01a5e087d122fd0f32bdaca24200f859c814068936683` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d3f42b5d1b66a3f8e6539b162d8334b813707cd5071ff17f34610ac95de93a53`) at **`2026-12-31 04:40:37 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `rainbow_matchings_cyclic_packings_v1.pdf.tsr` certifies `rainbow_matchings_cyclic_packings_v1.pdf` (SHA-256 `3ef5c990739ff83f3ff04c39119137b009e83634cf6ff4671f690b24d9b5cba2`) at **`2026-12-31 04:40:37 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d3f42b5d1b66a3f8e6539b162d8334b813707cd5071ff17f34610ac95de93a53`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `rainbow_matchings_cyclic_packings_v1.pdf.ots` certifies `rainbow_matchings_cyclic_packings_v1.pdf` (SHA-256 `3ef5c990739ff83f3ff04c39119137b009e83634cf6ff4671f690b24d9b5cba2`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821372
- **GitHub:** https://github.com/david44hello/paper_rainbow_matchings_cyclic_packings/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821372`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_rainbow_matchings_cyclic_packings/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_rainbow_matchings_cyclic_packings`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_rainbow_matchings_cyclic_packings (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `rainbow_matchings_cyclic_packings_v1.pdf` and `rainbow_matchings_cyclic_packings_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
