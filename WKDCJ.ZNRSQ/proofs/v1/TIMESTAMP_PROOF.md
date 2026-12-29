# Cryptographic Timestamp Proof — paper_rarefied_gas_slip_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_rarefied_gas_slip_bounds (v1)`
- **Proof Package Generated:** `2026-12-29 19:59:07 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `52106f0a6eea40e287ca7c1b51675a5a7de23300a6fdc99219453a17d5f864c1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 19:59:00 UTC** (signed by DigiCert, serial `0x1AA2292D9BD6EB8AD0A819F0E30F0FBA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 19:59 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `rarefied_gas_slip_bounds_v1.pdf` | 961,291 | `f32f1ff87fef54aa72de20e7cc279431a71b8014fcc3d2a379fa80db26194928` |
| `rarefied_gas_slip_bounds_v1.tex` | 237,313 | `fe16b90fbdb366a0c2641c1560e204892e5161540856a2f4b6c81effd9b703ca` |
| `rarefied_gas_slip_bounds_v1_source.zip` | 205,757 | `0ad9f556ca131ec67aa44f8a619171cbc75a77ad6a47dd827fa725cf5ac03d60` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `52106f0a6eea40e287ca7c1b51675a5a7de23300a6fdc99219453a17d5f864c1`) at **`2026-12-29 19:59:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `rarefied_gas_slip_bounds_v1.pdf.tsr` certifies `rarefied_gas_slip_bounds_v1.pdf` (SHA-256 `f32f1ff87fef54aa72de20e7cc279431a71b8014fcc3d2a379fa80db26194928`) at **`2026-12-29 19:59:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `52106f0a6eea40e287ca7c1b51675a5a7de23300a6fdc99219453a17d5f864c1`) — **Pending Bitcoin confirmation — submitted 2026-12-29 19:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `rarefied_gas_slip_bounds_v1.pdf.ots` certifies `rarefied_gas_slip_bounds_v1.pdf` (SHA-256 `f32f1ff87fef54aa72de20e7cc279431a71b8014fcc3d2a379fa80db26194928`) — **Pending Bitcoin confirmation — submitted 2026-12-29 19:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25766891
- **GitHub:** https://github.com/david44hello/paper_rarefied_gas_slip_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25766891`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_rarefied_gas_slip_bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_rarefied_gas_slip_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_rarefied_gas_slip_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `rarefied_gas_slip_bounds_v1.pdf` and `rarefied_gas_slip_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
