# Cryptographic Timestamp Proof — paper_burns_katok_angular_rank_speeds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_burns_katok_angular_rank_speeds (v1)`
- **Proof Package Generated:** `2026-12-31 04:51:04 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `234105e5765009e0cd0b118bb934512357df23282a12716c43eaa16c1801fd9b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:50:58 UTC** (signed by DigiCert, serial `0xF5D57FA74258AA1DF618E009A7232DE0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `burns_katok_angular_rank_speeds_v1.pdf` | 854,647 | `2ef3411cac680ad09fe8302086255120ceafc6935697650b55f02b8e6796294e` |
| `burns_katok_angular_rank_speeds_v1.tex` | 306,466 | `9bfd97cf6ac70b9ff5dfea27a3595109171a39a3490a256d25bc377e358a0c3c` |
| `burns_katok_angular_rank_speeds_v1_source.zip` | 100,511 | `a00fc8a0607fe607e5e357b4f5ef04aaab9f9c1bdc8e9b3b520f453e60006f54` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `234105e5765009e0cd0b118bb934512357df23282a12716c43eaa16c1801fd9b`) at **`2026-12-31 04:50:58 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `burns_katok_angular_rank_speeds_v1.pdf.tsr` certifies `burns_katok_angular_rank_speeds_v1.pdf` (SHA-256 `2ef3411cac680ad09fe8302086255120ceafc6935697650b55f02b8e6796294e`) at **`2026-12-31 04:50:58 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `234105e5765009e0cd0b118bb934512357df23282a12716c43eaa16c1801fd9b`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `burns_katok_angular_rank_speeds_v1.pdf.ots` certifies `burns_katok_angular_rank_speeds_v1.pdf` (SHA-256 `2ef3411cac680ad09fe8302086255120ceafc6935697650b55f02b8e6796294e`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821398
- **GitHub:** https://github.com/david44hello/paper_burns_katok_angular_rank_speeds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821398`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_burns_katok_angular_rank_speeds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_burns_katok_angular_rank_speeds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_burns_katok_angular_rank_speeds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `burns_katok_angular_rank_speeds_v1.pdf` and `burns_katok_angular_rank_speeds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
