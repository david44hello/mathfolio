# Cryptographic Timestamp Proof — paper_3d_pipe_poiseuille_stability (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d_pipe_poiseuille_stability (v3)`
- **Proof Package Generated:** `2026-12-27 20:30:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `fe2dd6b4d8a5f90040d6044e9d12e028c31713dc8c799c2189a996dbba00d48b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 20:30:24 UTC** (signed by DigiCert, serial `0xEEBD91B8BF6FF9D600EEC4BED0AD0F29`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 20:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_pipe_poiseuille_stability_v3.pdf` | 877,533 | `2c5d28feaa54d30222d4041f6e98e294eac5c147846bd688289f707f375693c5` |
| `3d_pipe_poiseuille_stability_v3.tex` | 202,432 | `f98b975bf91c2031517fc091175f7551ff9dc343ec77b0ce2a9e757f31e6cb0d` |
| `3d_pipe_poiseuille_stability_v3_source.zip` | 205,998 | `193ced970fd940739bde9895ba396292a16ab2d269405d2cd32d844ad8ff52bf` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `fe2dd6b4d8a5f90040d6044e9d12e028c31713dc8c799c2189a996dbba00d48b`) at **`2026-12-27 20:30:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_pipe_poiseuille_stability_v3.pdf.tsr` certifies `3d_pipe_poiseuille_stability_v3.pdf` (SHA-256 `2c5d28feaa54d30222d4041f6e98e294eac5c147846bd688289f707f375693c5`) at **`2026-12-27 20:30:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `fe2dd6b4d8a5f90040d6044e9d12e028c31713dc8c799c2189a996dbba00d48b`) — **Pending Bitcoin confirmation — submitted 2026-12-27 20:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_pipe_poiseuille_stability_v3.pdf.ots` certifies `3d_pipe_poiseuille_stability_v3.pdf` (SHA-256 `2c5d28feaa54d30222d4041f6e98e294eac5c147846bd688289f707f375693c5`) — **Pending Bitcoin confirmation — submitted 2026-12-27 20:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25697063
- **GitHub:** https://github.com/david44hello/paper_3d_pipe_poiseuille_stability/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25697063`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d_pipe_poiseuille_stability/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d_pipe_poiseuille_stability`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d_pipe_poiseuille_stability (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_pipe_poiseuille_stability_v3.pdf` and `3d_pipe_poiseuille_stability_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
