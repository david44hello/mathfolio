# Cryptographic Timestamp Proof — paper_commuting_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_commuting_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-30 02:35:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `39070d905e947cef7dc0ffd422ab797015c62145a179169e11d516c6d349aa3e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 02:35:06 UTC** (signed by DigiCert, serial `0x73AE3456B379992BC3698C6A9707603D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 02:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `commuting_ergodic_averages_v1.pdf` | 1,500,074 | `2a7ec31154ceb768382b02f09f2d9761f3e7bef3ba1e5cbd6a1f03e2134e4d2b` |
| `commuting_ergodic_averages_v1.tex` | 733,264 | `8620bf99f3f2b07899a7a68f207ea98a81152ce050c89c06b74bfec6c0aa1365` |
| `commuting_ergodic_averages_v1_source.zip` | 239,572 | `0880bb489104e699b662ba4c9371477b4ec6c035b487eeb288d7eeec5c65f9f3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `39070d905e947cef7dc0ffd422ab797015c62145a179169e11d516c6d349aa3e`) at **`2026-12-30 02:35:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `commuting_ergodic_averages_v1.pdf.tsr` certifies `commuting_ergodic_averages_v1.pdf` (SHA-256 `2a7ec31154ceb768382b02f09f2d9761f3e7bef3ba1e5cbd6a1f03e2134e4d2b`) at **`2026-12-30 02:35:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `39070d905e947cef7dc0ffd422ab797015c62145a179169e11d516c6d349aa3e`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `commuting_ergodic_averages_v1.pdf.ots` certifies `commuting_ergodic_averages_v1.pdf` (SHA-256 `2a7ec31154ceb768382b02f09f2d9761f3e7bef3ba1e5cbd6a1f03e2134e4d2b`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25774883
- **GitHub:** https://github.com/david44hello/paper_commuting_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25774883`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_commuting_ergodic_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_commuting_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_commuting_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `commuting_ergodic_averages_v1.pdf` and `commuting_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
