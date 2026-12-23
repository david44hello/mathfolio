# Cryptographic Timestamp Proof — paper_morton-silverman-projective-plane-dynamical-lang (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_morton-silverman-projective-plane-dynamical-lang (v4)`
- **Proof Package Generated:** `2026-12-23 10:26:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d71c75edff8c92b96d749b531ce60e0cf033f9e60be643032e6fb07a328215e2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 10:26:24 UTC** (signed by DigiCert, serial `0xC606AE25320E643A49390777124240CA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 10:26 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `morton_silverman_projective_plane_dynamical_lang_v4_frozen.pdf` | 952,777 | `71ae867d29b84891ce1902db862faf804d1d01a139ee4bc805b3c0d9934aeef8` |
| `morton_silverman_projective_plane_dynamical_lang_v4.tex` | 172,633 | `a3cc6f8422d346a9b2cadfe095487eec20a3e3aa1834e69c73d42f7fecee2032` |
| `morton_silverman_projective_plane_dynamical_lang_v4_source.zip` | 53,935 | `56cab61bec5eee7e34ece2c7988254ac2ac12b5f386daf399befcea30083c111` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d71c75edff8c92b96d749b531ce60e0cf033f9e60be643032e6fb07a328215e2`) at **`2026-12-23 10:26:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `morton_silverman_projective_plane_dynamical_lang_v4_frozen.pdf.tsr` certifies `morton_silverman_projective_plane_dynamical_lang_v4_frozen.pdf` (SHA-256 `71ae867d29b84891ce1902db862faf804d1d01a139ee4bc805b3c0d9934aeef8`) at **`2026-12-23 10:26:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d71c75edff8c92b96d749b531ce60e0cf033f9e60be643032e6fb07a328215e2`) — **Pending Bitcoin confirmation — submitted 2026-12-23 10:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `morton_silverman_projective_plane_dynamical_lang_v4_frozen.pdf.ots` certifies `morton_silverman_projective_plane_dynamical_lang_v4_frozen.pdf` (SHA-256 `71ae867d29b84891ce1902db862faf804d1d01a139ee4bc805b3c0d9934aeef8`) — **Pending Bitcoin confirmation — submitted 2026-12-23 10:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25561199
- **GitHub:** https://github.com/david44hello/paper_morton-silverman-projective-plane-dynamical-lang/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25561199`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_morton-silverman-projective-plane-dynamical-lang/tree/v4`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_morton-silverman-projective-plane-dynamical-lang`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_morton-silverman-projective-plane-dynamical-lang (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `morton_silverman_projective_plane_dynamical_lang_v4_frozen.pdf` and `morton_silverman_projective_plane_dynamical_lang_v4_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
