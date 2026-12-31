# Cryptographic Timestamp Proof — paper_jumps_multiple_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_jumps_multiple_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-30 23:10:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `13cd1b681c86d2dca59242071eeb102557df2dda47e445f33b8c932301f0ac22`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 23:10:06 UTC** (signed by DigiCert, serial `0x5D42FF59D053FB1DBD84682C2BF767F8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 23:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `jumps_multiple_ergodic_averages_v1.pdf` | 1,044,798 | `4b897f5cbe23cc7a0fe7b5073d898175cc857df5785994fafab66317c02e796f` |
| `jumps_multiple_ergodic_averages_v1.tex` | 344,622 | `0c937d237b1798e575797c2046a7e8d7f2894bdf356ee675282f3c4fde44906a` |
| `jumps_multiple_ergodic_averages_v1_source.zip` | 118,641 | `5c8f96f8db5c1fcf0714d4e64bcb6fc53c0bb6697402213639827a4e792d0fdd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `13cd1b681c86d2dca59242071eeb102557df2dda47e445f33b8c932301f0ac22`) at **`2026-12-30 23:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `jumps_multiple_ergodic_averages_v1.pdf.tsr` certifies `jumps_multiple_ergodic_averages_v1.pdf` (SHA-256 `4b897f5cbe23cc7a0fe7b5073d898175cc857df5785994fafab66317c02e796f`) at **`2026-12-30 23:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `13cd1b681c86d2dca59242071eeb102557df2dda47e445f33b8c932301f0ac22`) — **Pending Bitcoin confirmation — submitted 2026-12-30 23:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `jumps_multiple_ergodic_averages_v1.pdf.ots` certifies `jumps_multiple_ergodic_averages_v1.pdf` (SHA-256 `4b897f5cbe23cc7a0fe7b5073d898175cc857df5785994fafab66317c02e796f`) — **Pending Bitcoin confirmation — submitted 2026-12-30 23:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811135
- **GitHub:** https://github.com/david44hello/paper_jumps_multiple_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811135`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_jumps_multiple_ergodic_averages/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_jumps_multiple_ergodic_averages`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `jumps_multiple_ergodic_averages_v1.pdf` and `jumps_multiple_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
