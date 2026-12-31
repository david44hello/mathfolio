# Cryptographic Timestamp Proof — paper_convection_dynamo (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_convection_dynamo (v1)`
- **Proof Package Generated:** `2026-12-31 15:10:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `57ad2c9e36a9afa2d3461ecc3536b9c29051cb39db901fa17d5cb67631c8c7de`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 15:10:06 UTC** (signed by DigiCert, serial `0xF68C6861205AC0FF5890A4788B139CC1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 15:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `convection_dynamo_v1.pdf` | 1,031,474 | `8ec87d7de2136c13382fd6d6ce28e8c908672d7c608fa6d53cc1f16ac7651c3d` |
| `convection_dynamo_v1.tex` | 136,047 | `2838e5ecb0491fb4da61c8c65110160827115d653be0107ce5a5d0a6aabafe58` |
| `convection_dynamo_v1_source.zip` | 498,720 | `fb0e723b96a448f54afeecefa0a9a785ec77324339cfa4f9363403c1b80ab239` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `57ad2c9e36a9afa2d3461ecc3536b9c29051cb39db901fa17d5cb67631c8c7de`) at **`2026-12-31 15:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `convection_dynamo_v1.pdf.tsr` certifies `convection_dynamo_v1.pdf` (SHA-256 `8ec87d7de2136c13382fd6d6ce28e8c908672d7c608fa6d53cc1f16ac7651c3d`) at **`2026-12-31 15:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `57ad2c9e36a9afa2d3461ecc3536b9c29051cb39db901fa17d5cb67631c8c7de`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `convection_dynamo_v1.pdf.ots` certifies `convection_dynamo_v1.pdf` (SHA-256 `8ec87d7de2136c13382fd6d6ce28e8c908672d7c608fa6d53cc1f16ac7651c3d`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25837578
- **GitHub:** https://github.com/david44hello/paper_convection_dynamo/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25837578`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_convection_dynamo/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_convection_dynamo`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_convection_dynamo (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `convection_dynamo_v1.pdf` and `convection_dynamo_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
