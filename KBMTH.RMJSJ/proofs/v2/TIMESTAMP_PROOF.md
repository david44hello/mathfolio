# Cryptographic Timestamp Proof — paper_kac_exponential_relaxation_without_chaos (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_kac_exponential_relaxation_without_chaos (v2)`
- **Proof Package Generated:** `2026-12-31 15:20:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d1c6ed034328243580bce74ab3fca10f7b922dd43b87375dad876aee836f9e3f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 15:20:08 UTC** (signed by DigiCert, serial `0x7CB17D153E0C32CC30C177BBD2821BAA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 15:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `kac_exponential_relaxation_without_chaos_v2.pdf` | 973,078 | `fe6a43be43de70a8b9f063043dd8eebac987c682c9e19000954adbbf9312c244` |
| `kac_exponential_relaxation_without_chaos_v2.tex` | 280,260 | `b4eec7445d0f541dba07a9de5eb3c2f342672c04db589c78f83693c3313e6ebc` |
| `kac_exponential_relaxation_without_chaos_v2_source.zip` | 85,659 | `3eb9fd6f50dcad2d6d5a6342e77e83e45fe892534a4664663cd2a032067003c7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d1c6ed034328243580bce74ab3fca10f7b922dd43b87375dad876aee836f9e3f`) at **`2026-12-31 15:20:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `kac_exponential_relaxation_without_chaos_v2.pdf.tsr` certifies `kac_exponential_relaxation_without_chaos_v2.pdf` (SHA-256 `fe6a43be43de70a8b9f063043dd8eebac987c682c9e19000954adbbf9312c244`) at **`2026-12-31 15:20:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d1c6ed034328243580bce74ab3fca10f7b922dd43b87375dad876aee836f9e3f`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `kac_exponential_relaxation_without_chaos_v2.pdf.ots` certifies `kac_exponential_relaxation_without_chaos_v2.pdf` (SHA-256 `fe6a43be43de70a8b9f063043dd8eebac987c682c9e19000954adbbf9312c244`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25837864
- **GitHub:** https://github.com/david44hello/paper_kac_exponential_relaxation_without_chaos/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25837864`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_kac_exponential_relaxation_without_chaos/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_kac_exponential_relaxation_without_chaos`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_kac_exponential_relaxation_without_chaos (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `kac_exponential_relaxation_without_chaos_v2.pdf` and `kac_exponential_relaxation_without_chaos_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
