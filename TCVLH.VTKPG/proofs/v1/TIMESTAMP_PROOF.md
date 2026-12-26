# Cryptographic Timestamp Proof — paper_directional_translation_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_directional_translation_bounds (v1)`
- **Proof Package Generated:** `2026-12-26 16:30:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c06fa714d4cc43f344cb39bd1d13d9735179f5ba4b1210852c22a8bf8bcbd035`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 16:30:23 UTC** (signed by DigiCert, serial `0xD443E80BAD0364CCBAE1C780BE090AB4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 16:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `directional_translation_bounds_v1.pdf` | 531,509 | `42b8b7291b5f3407cfc4fbc363b0e1e10e7b8d4bba92baa5f8896c569d6f679e` |
| `directional_translation_bounds_v1.tex` | 109,854 | `1900913be7aa4c0624f9fe9c21df453a60da4447b2595ba2e1197416a97b1491` |
| `directional_translation_bounds_v1_source.zip` | 38,232 | `68567aff1d1615b9156c3051124bd608fb55d67d639c9782426f22dccf696f8c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c06fa714d4cc43f344cb39bd1d13d9735179f5ba4b1210852c22a8bf8bcbd035`) at **`2026-12-26 16:30:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `directional_translation_bounds_v1.pdf.tsr` certifies `directional_translation_bounds_v1.pdf` (SHA-256 `42b8b7291b5f3407cfc4fbc363b0e1e10e7b8d4bba92baa5f8896c569d6f679e`) at **`2026-12-26 16:30:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c06fa714d4cc43f344cb39bd1d13d9735179f5ba4b1210852c22a8bf8bcbd035`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `directional_translation_bounds_v1.pdf.ots` certifies `directional_translation_bounds_v1.pdf` (SHA-256 `42b8b7291b5f3407cfc4fbc363b0e1e10e7b8d4bba92baa5f8896c569d6f679e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25661291
- **GitHub:** https://github.com/david44hello/paper_directional_translation_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25661291`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_directional_translation_bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_directional_translation_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_directional_translation_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `directional_translation_bounds_v1.pdf` and `directional_translation_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
