# Cryptographic Timestamp Proof — paper_atmospheric_escape_bounds (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_atmospheric_escape_bounds (v2)`
- **Proof Package Generated:** `2026-12-29 02:20:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c0c2b40d9b858aa91c91eaa9b3baeafdaf5356f31f5b096bae4b313f6b820fa1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 02:20:27 UTC** (signed by DigiCert, serial `0x4B44CA226F87647DF5B0D7CCAE71A373`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 02:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `radiative_cooling_caps_atmospheric_outflow_v2.pdf` | 1,142,216 | `f55a9a0136f1f4cbf39200139ca07c5865c7248f1c1a1e7d3a5bb39793d57f93` |
| `radiative_cooling_caps_atmospheric_outflow_v2.tex` | 189,477 | `7c84afc51a9330e266075e2c398248739410abfa0a6f78c2aed8d62d7451cb45` |
| `radiative_cooling_caps_atmospheric_outflow_v2_source.zip` | 363,129 | `8c001007e0975287ca9e1e52b9a8370fd230a0f1ae1a095aeef1d19f7d30acca` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c0c2b40d9b858aa91c91eaa9b3baeafdaf5356f31f5b096bae4b313f6b820fa1`) at **`2026-12-29 02:20:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `radiative_cooling_caps_atmospheric_outflow_v2.pdf.tsr` certifies `radiative_cooling_caps_atmospheric_outflow_v2.pdf` (SHA-256 `f55a9a0136f1f4cbf39200139ca07c5865c7248f1c1a1e7d3a5bb39793d57f93`) at **`2026-12-29 02:20:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c0c2b40d9b858aa91c91eaa9b3baeafdaf5356f31f5b096bae4b313f6b820fa1`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `radiative_cooling_caps_atmospheric_outflow_v2.pdf.ots` certifies `radiative_cooling_caps_atmospheric_outflow_v2.pdf` (SHA-256 `f55a9a0136f1f4cbf39200139ca07c5865c7248f1c1a1e7d3a5bb39793d57f93`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25735523
- **GitHub:** https://github.com/david44hello/paper_atmospheric_escape_bounds/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25735523`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_atmospheric_escape_bounds/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_atmospheric_escape_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_atmospheric_escape_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `radiative_cooling_caps_atmospheric_outflow_v2.pdf` and `radiative_cooling_caps_atmospheric_outflow_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
