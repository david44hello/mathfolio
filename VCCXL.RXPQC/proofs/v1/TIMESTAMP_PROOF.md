# Cryptographic Timestamp Proof — paper_cube_sections_isotropic_constant (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cube_sections_isotropic_constant (v1)`
- **Proof Package Generated:** `2026-12-26 23:35:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ade97f8135af7d4663e7748a627d775826700203eb8473fb10476715a409ae09`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 23:35:22 UTC** (signed by DigiCert, serial `0x7B42EECBE50B63711F4BC59A1E411F44`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 23:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cube_sections_isotropic_constant_v1.pdf` | 471,003 | `f746cda496fc65c58453a306a1f58c8f2acb9d4df56b551b0143a96f0ea3925e` |
| `cube_sections_isotropic_constant_v1.tex` | 65,735 | `3ff181095c6d30a7ad5f98c7a9bc924deb9d8fd42667ecbbbedfc3189e9406a8` |
| `cube_sections_isotropic_constant_v1_source.zip` | 23,835 | `4125342dedbd6e1d36387143bde36b599cdcfc2a9ca036043954fd8edd35102e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ade97f8135af7d4663e7748a627d775826700203eb8473fb10476715a409ae09`) at **`2026-12-26 23:35:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cube_sections_isotropic_constant_v1.pdf.tsr` certifies `cube_sections_isotropic_constant_v1.pdf` (SHA-256 `f746cda496fc65c58453a306a1f58c8f2acb9d4df56b551b0143a96f0ea3925e`) at **`2026-12-26 23:35:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ade97f8135af7d4663e7748a627d775826700203eb8473fb10476715a409ae09`) — **Pending Bitcoin confirmation — submitted 2026-12-26 23:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cube_sections_isotropic_constant_v1.pdf.ots` certifies `cube_sections_isotropic_constant_v1.pdf` (SHA-256 `f746cda496fc65c58453a306a1f58c8f2acb9d4df56b551b0143a96f0ea3925e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 23:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25670512
- **GitHub:** https://github.com/david44hello/paper_cube_sections_isotropic_constant/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25670512`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_cube_sections_isotropic_constant/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_cube_sections_isotropic_constant`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cube_sections_isotropic_constant_v1.pdf` and `cube_sections_isotropic_constant_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
