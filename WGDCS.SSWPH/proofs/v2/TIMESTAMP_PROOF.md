# Cryptographic Timestamp Proof — paper_pipe_flow_radial_growth (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_pipe_flow_radial_growth (v2)`
- **Proof Package Generated:** `2026-12-29 17:16:18 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e9cac6b7e7fb4fdd521fe8f5febd5f0a30fe89a9bb9232a42783f660d9743af4`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 17:16:11 UTC** (signed by DigiCert, serial `0xD3DF74F5EFB6801E9ED4D7BC8B3905F6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 17:16 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `pipe_radial_growth_v2.pdf` | 383,894 | `456524f30212b082e4a02de913870f02aa038017e7cb12bab6dc03d07bbffd33` |
| `pipe_radial_growth_v2.tex` | 25,334 | `d597af38a517857a9561d0210d26a158460c2edc800be802156f9dcf934db56c` |
| `pipe_radial_growth_v2_source.zip` | 10,153 | `921bdb76a1a43f0d74fa75160800456f60d464a67058c0606304933a6d4cb8b6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e9cac6b7e7fb4fdd521fe8f5febd5f0a30fe89a9bb9232a42783f660d9743af4`) at **`2026-12-29 17:16:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `pipe_radial_growth_v2.pdf.tsr` certifies `pipe_radial_growth_v2.pdf` (SHA-256 `456524f30212b082e4a02de913870f02aa038017e7cb12bab6dc03d07bbffd33`) at **`2026-12-29 17:16:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e9cac6b7e7fb4fdd521fe8f5febd5f0a30fe89a9bb9232a42783f660d9743af4`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:16 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `pipe_radial_growth_v2.pdf.ots` certifies `pipe_radial_growth_v2.pdf` (SHA-256 `456524f30212b082e4a02de913870f02aa038017e7cb12bab6dc03d07bbffd33`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:16 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25762489
- **GitHub:** https://github.com/david44hello/paper_pipe_flow_radial_growth/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25762489`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_pipe_flow_radial_growth/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_pipe_flow_radial_growth`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_pipe_flow_radial_growth (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `pipe_radial_growth_v2.pdf` and `pipe_radial_growth_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
