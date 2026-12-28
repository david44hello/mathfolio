# Cryptographic Timestamp Proof — paper_navier_stokes_double_exponential (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_navier_stokes_double_exponential (v3)`
- **Proof Package Generated:** `2026-12-28 03:20:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a1e0731bfe0a8ea708b7ed654b4bf368d47a3ec62b8b6b0139d69565491d189a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 03:20:23 UTC** (signed by DigiCert, serial `0x713131430A2C2B82B062A2EF8816BF41`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 03:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `navier_stokes_double_exponential_v3.pdf` | 731,114 | `dd1ea687fc31e95233aabed61fb25e90280e7f960f780f63e20d3d6d06256dc3` |
| `navier_stokes_double_exponential_v3.tex` | 92,986 | `88f03060c2584b031cdbd7e0d4eb8cd7ac8fc758dc4a7d79ba469a9340afdaf5` |
| `navier_stokes_double_exponential_v3_source.zip` | 167,338 | `f4835353529f0f4510593bf414c85474763b8ff9ade2c0d274787b674afba703` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a1e0731bfe0a8ea708b7ed654b4bf368d47a3ec62b8b6b0139d69565491d189a`) at **`2026-12-28 03:20:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `navier_stokes_double_exponential_v3.pdf.tsr` certifies `navier_stokes_double_exponential_v3.pdf` (SHA-256 `dd1ea687fc31e95233aabed61fb25e90280e7f960f780f63e20d3d6d06256dc3`) at **`2026-12-28 03:20:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a1e0731bfe0a8ea708b7ed654b4bf368d47a3ec62b8b6b0139d69565491d189a`) — **Pending Bitcoin confirmation — submitted 2026-12-28 03:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `navier_stokes_double_exponential_v3.pdf.ots` certifies `navier_stokes_double_exponential_v3.pdf` (SHA-256 `dd1ea687fc31e95233aabed61fb25e90280e7f960f780f63e20d3d6d06256dc3`) — **Pending Bitcoin confirmation — submitted 2026-12-28 03:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25703548
- **GitHub:** https://github.com/david44hello/paper_navier_stokes_double_exponential/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25703548`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_navier_stokes_double_exponential/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_navier_stokes_double_exponential`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_navier_stokes_double_exponential (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `navier_stokes_double_exponential_v3.pdf` and `navier_stokes_double_exponential_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
