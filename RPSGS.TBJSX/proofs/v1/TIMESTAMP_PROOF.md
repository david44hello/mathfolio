# Cryptographic Timestamp Proof — paper_mccullough_last_graded_shift (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_mccullough_last_graded_shift (v1)`
- **Proof Package Generated:** `2026-12-30 00:58:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2369b1fb00689e4056578901fa50d24e15d4d639b930d1b899041730b6505f26`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 00:58:07 UTC** (signed by DigiCert, serial `0x40C765E9273751213B4BC2265ED75375`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 00:58 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `mccullough_last_graded_shift_v1.pdf` | 358,807 | `7d397f67481b39e9626b9db60b9477c027cf32b4e70fe9e3699123c8a5b0587c` |
| `mccullough_last_graded_shift_v1.tex` | 19,046 | `b0d4eacc44a74a4b3c77d0ae39e45ab30b22a521c1f90e1ebdc138e503b30ebb` |
| `mccullough_last_graded_shift_v1_source.zip` | 7,336 | `c0a38119b69529d71930a8bda171dae372b00bacc582a9f3e209c078a07f8a9c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2369b1fb00689e4056578901fa50d24e15d4d639b930d1b899041730b6505f26`) at **`2026-12-30 00:58:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `mccullough_last_graded_shift_v1.pdf.tsr` certifies `mccullough_last_graded_shift_v1.pdf` (SHA-256 `7d397f67481b39e9626b9db60b9477c027cf32b4e70fe9e3699123c8a5b0587c`) at **`2026-12-30 00:58:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2369b1fb00689e4056578901fa50d24e15d4d639b930d1b899041730b6505f26`) — **Pending Bitcoin confirmation — submitted 2026-12-30 00:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `mccullough_last_graded_shift_v1.pdf.ots` certifies `mccullough_last_graded_shift_v1.pdf` (SHA-256 `7d397f67481b39e9626b9db60b9477c027cf32b4e70fe9e3699123c8a5b0587c`) — **Pending Bitcoin confirmation — submitted 2026-12-30 00:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771572
- **GitHub:** https://github.com/david44hello/paper_mccullough_last_graded_shift/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771572`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_mccullough_last_graded_shift/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_mccullough_last_graded_shift`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_mccullough_last_graded_shift (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `mccullough_last_graded_shift_v1.pdf` and `mccullough_last_graded_shift_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
