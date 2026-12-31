# Cryptographic Timestamp Proof — paper_analytic_conjugacy_equal_marked_lengths (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_analytic_conjugacy_equal_marked_lengths (v1)`
- **Proof Package Generated:** `2026-12-31 00:25:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a44b57f32d5f73cb3e06e51627c2201d629f8d7b66df81c8661316d624cd3987`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 00:25:07 UTC** (signed by DigiCert, serial `0xD69FBD1F3DB387F20DEF56ADD006D1D6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 00:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `analytic_conjugacy_equal_marked_lengths_v1.pdf` | 1,860,686 | `4bb6bb5c1e87031c6ea45372b4597098d1060d66fd56a129aa6aff6a7c4d89cd` |
| `analytic_conjugacy_equal_marked_lengths_v1.tex` | 874,580 | `28cea8a5c5a7dc2731c5728967c485e7e3f388a160271693f645d767154519b5` |
| `analytic_conjugacy_equal_marked_lengths_v1_source.zip` | 295,536 | `cba27e39342afbdedeba378a069af8d25b0cd1f1d0e49047589e3d421bc3b58e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a44b57f32d5f73cb3e06e51627c2201d629f8d7b66df81c8661316d624cd3987`) at **`2026-12-31 00:25:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `analytic_conjugacy_equal_marked_lengths_v1.pdf.tsr` certifies `analytic_conjugacy_equal_marked_lengths_v1.pdf` (SHA-256 `4bb6bb5c1e87031c6ea45372b4597098d1060d66fd56a129aa6aff6a7c4d89cd`) at **`2026-12-31 00:25:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a44b57f32d5f73cb3e06e51627c2201d629f8d7b66df81c8661316d624cd3987`) — **Pending Bitcoin confirmation — submitted 2026-12-31 00:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `analytic_conjugacy_equal_marked_lengths_v1.pdf.ots` certifies `analytic_conjugacy_equal_marked_lengths_v1.pdf` (SHA-256 `4bb6bb5c1e87031c6ea45372b4597098d1060d66fd56a129aa6aff6a7c4d89cd`) — **Pending Bitcoin confirmation — submitted 2026-12-31 00:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811427
- **GitHub:** https://github.com/david44hello/paper_analytic_conjugacy_equal_marked_lengths/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811427`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_analytic_conjugacy_equal_marked_lengths/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_analytic_conjugacy_equal_marked_lengths`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_analytic_conjugacy_equal_marked_lengths (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `analytic_conjugacy_equal_marked_lengths_v1.pdf` and `analytic_conjugacy_equal_marked_lengths_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
