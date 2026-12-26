# Cryptographic Timestamp Proof — paper_bsd-rank-complex-real-multiplication (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_bsd-rank-complex-real-multiplication (v2)`
- **Proof Package Generated:** `2026-12-26 01:26:51 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5d7f5cec2a95a76c115d89fabbd75df644591390b302d5f61e36da57b19b1191`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 01:26:45 UTC** (signed by DigiCert, serial `0xEEF98DCB09C9BB45BECFFE43D3167C24`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 01:26 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `bsd_rank_complex_real_multiplication.pdf` | 984,553 | `bba2900fdc8dd08a30d68f4da107a5d5f66a76d1787bb5abdcaadb8d6259db18` |
| `bsd_rank_complex_real_multiplication.tex` | 277,696 | `510ee3ad3a5279faffb101e437d4f240852794bc020bed0ac483c76b13747aea` |
| `bsd_rank_complex_real_multiplication_source.zip` | 184,961 | `3f53077fa6034621fc6db779f0b1521ad1f0fe88086ee1f6223ef4da43849ffd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5d7f5cec2a95a76c115d89fabbd75df644591390b302d5f61e36da57b19b1191`) at **`2026-12-26 01:26:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `bsd_rank_complex_real_multiplication.pdf.tsr` certifies `bsd_rank_complex_real_multiplication.pdf` (SHA-256 `bba2900fdc8dd08a30d68f4da107a5d5f66a76d1787bb5abdcaadb8d6259db18`) at **`2026-12-26 01:26:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5d7f5cec2a95a76c115d89fabbd75df644591390b302d5f61e36da57b19b1191`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `bsd_rank_complex_real_multiplication.pdf.ots` certifies `bsd_rank_complex_real_multiplication.pdf` (SHA-256 `bba2900fdc8dd08a30d68f4da107a5d5f66a76d1787bb5abdcaadb8d6259db18`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25643918
- **GitHub:** https://github.com/david44hello/paper_bsd-rank-complex-real-multiplication/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25643918`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_bsd-rank-complex-real-multiplication/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_bsd-rank-complex-real-multiplication`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_bsd-rank-complex-real-multiplication (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `bsd_rank_complex_real_multiplication.pdf` and `bsd_rank_complex_real_multiplication.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
