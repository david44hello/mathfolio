# Cryptographic Timestamp Proof — paper_hadwiger_illumination_near_cube (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_near_cube (v1)`
- **Proof Package Generated:** `2026-12-30 20:55:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c206c856bd36eff436a296a72b6c581e4e8cd3728ff7c6b1f53af565d710183f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 20:55:08 UTC** (signed by DigiCert, serial `0x196D18DBF127D8CE0C6B5B80E3B4C510`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 20:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_near_cube_v1.pdf` | 1,156,094 | `a582955e6d59e468b651e6aaa3458ecd5e33a91c3688128c111f3e79b8547b05` |
| `hadwiger_illumination_near_cube_v1.tex` | 370,045 | `c09165a2b94121bc7e829c736cf044f2956a765706c2a8750d741314a630bc52` |
| `hadwiger_illumination_near_cube_v1_source.zip` | 124,398 | `ec3f11519ad261587db4aa9aedf1f4f80059288e27bf3c9f29cacece0bcc91d0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c206c856bd36eff436a296a72b6c581e4e8cd3728ff7c6b1f53af565d710183f`) at **`2026-12-30 20:55:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_near_cube_v1.pdf.tsr` certifies `hadwiger_illumination_near_cube_v1.pdf` (SHA-256 `a582955e6d59e468b651e6aaa3458ecd5e33a91c3688128c111f3e79b8547b05`) at **`2026-12-30 20:55:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c206c856bd36eff436a296a72b6c581e4e8cd3728ff7c6b1f53af565d710183f`) — **Pending Bitcoin confirmation — submitted 2026-12-30 20:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_near_cube_v1.pdf.ots` certifies `hadwiger_illumination_near_cube_v1.pdf` (SHA-256 `a582955e6d59e468b651e6aaa3458ecd5e33a91c3688128c111f3e79b8547b05`) — **Pending Bitcoin confirmation — submitted 2026-12-30 20:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25807623
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_near_cube/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25807623`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_near_cube/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_near_cube`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_near_cube (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_near_cube_v1.pdf` and `hadwiger_illumination_near_cube_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
