# Cryptographic Timestamp Proof — paper_magnet_strength_law (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_magnet_strength_law (v2)`
- **Proof Package Generated:** `2026-12-26 12:48:57 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `dde1ba89733904d3f4e24ac76d1974eda02a2e23609324ce9f15ab84fcd7e22c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 12:48:51 UTC** (signed by DigiCert, serial `0x9FCDE9E2358229B0DDDD695D0311E98F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 12:48 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `magnet_strength_law_v2.pdf` | 941,370 | `c865a34f744f6c644d273179d8b4caf4e8a4f9aed77e07c008ecff1e40affdb6` |
| `magnet_strength_law_v2.tex` | 134,859 | `03f303391194f47a9c6e0564637412a3f6e76412ae796e9755a75ecd0dfa5d01` |
| `magnet_strength_law_v2_source.zip` | 203,267 | `9c93caae1d739a4eeeed72af826ce00ac55c2ec2cafbe5184df0605915a32b86` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `dde1ba89733904d3f4e24ac76d1974eda02a2e23609324ce9f15ab84fcd7e22c`) at **`2026-12-26 12:48:51 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `magnet_strength_law_v2.pdf.tsr` certifies `magnet_strength_law_v2.pdf` (SHA-256 `c865a34f744f6c644d273179d8b4caf4e8a4f9aed77e07c008ecff1e40affdb6`) at **`2026-12-26 12:48:51 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `dde1ba89733904d3f4e24ac76d1974eda02a2e23609324ce9f15ab84fcd7e22c`) — **Pending Bitcoin confirmation — submitted 2026-12-26 12:48 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `magnet_strength_law_v2.pdf.ots` certifies `magnet_strength_law_v2.pdf` (SHA-256 `c865a34f744f6c644d273179d8b4caf4e8a4f9aed77e07c008ecff1e40affdb6`) — **Pending Bitcoin confirmation — submitted 2026-12-26 12:48 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25656439
- **GitHub:** https://github.com/david44hello/paper_magnet_strength_law/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25656439`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_magnet_strength_law/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_magnet_strength_law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_magnet_strength_law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `magnet_strength_law_v2.pdf` and `magnet_strength_law_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
