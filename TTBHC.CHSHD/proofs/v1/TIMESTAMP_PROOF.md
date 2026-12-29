# Cryptographic Timestamp Proof — paper_uniformly_convex_flow_blowup (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_uniformly_convex_flow_blowup (v1)`
- **Proof Package Generated:** `2026-12-29 03:36:03 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e346eeee8f1abf21f86694f9d2093b5d6484ffb48dd65b2b88506e805e796f74`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 03:35:57 UTC** (signed by DigiCert, serial `0x2FEFF4349E3D0F66F6D85DEB6DA378EA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 03:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `uniformly_convex_flow_blowup_v1.pdf` | 469,416 | `1b0b5e459ce620446349f8b57736d4354e59875c936b62534611ac1528f47b47` |
| `uniformly_convex_flow_blowup_v1.tex` | 49,595 | `921ab0ecc4189861e373b35a4e310aa573d081766267ab8945b966b1dbd95020` |
| `uniformly_convex_flow_blowup_v1_source.zip` | 18,455 | `6768999c25fdbfdcdf2d91b135b64f26bb4f0841b3e9d8dde0c54337386fe0d2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e346eeee8f1abf21f86694f9d2093b5d6484ffb48dd65b2b88506e805e796f74`) at **`2026-12-29 03:35:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `uniformly_convex_flow_blowup_v1.pdf.tsr` certifies `uniformly_convex_flow_blowup_v1.pdf` (SHA-256 `1b0b5e459ce620446349f8b57736d4354e59875c936b62534611ac1528f47b47`) at **`2026-12-29 03:35:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e346eeee8f1abf21f86694f9d2093b5d6484ffb48dd65b2b88506e805e796f74`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `uniformly_convex_flow_blowup_v1.pdf.ots` certifies `uniformly_convex_flow_blowup_v1.pdf` (SHA-256 `1b0b5e459ce620446349f8b57736d4354e59875c936b62534611ac1528f47b47`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25737079
- **GitHub:** https://github.com/david44hello/paper_uniformly_convex_flow_blowup/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25737079`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_uniformly_convex_flow_blowup/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_uniformly_convex_flow_blowup`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_uniformly_convex_flow_blowup (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `uniformly_convex_flow_blowup_v1.pdf` and `uniformly_convex_flow_blowup_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
