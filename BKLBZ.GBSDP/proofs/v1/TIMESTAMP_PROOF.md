# Cryptographic Timestamp Proof — paper_3d-quartic-field-boundary-trace (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d-quartic-field-boundary-trace (v1)`
- **Proof Package Generated:** `2026-12-26 03:35:50 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `aec259979a3f169f362420a457b8be31dfb71a8a573471494d74c8f504fc0e05`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 03:35:44 UTC** (signed by DigiCert, serial `0x27B131B3FF11D406F6FFD6E44B669619`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 03:35 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_quartic_field_boundary_trace_v1.pdf` | 505,628 | `36351fed40c6913fb1c48e13374760a6217a416f7caca41ec05383bdf74a5f77` |
| `3d_quartic_field_boundary_trace_v1.tex` | 98,923 | `9db4d76cba105bd4454c26f567b5202172437d755bebdefcdd20f5786fa1d54b` |
| `3d_quartic_field_boundary_trace_v1_source.zip` | 35,137 | `dd208a6b85b55fdf53d49865d821a2c8cba18ce046d26cb5195464dd8c8d34d4` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `aec259979a3f169f362420a457b8be31dfb71a8a573471494d74c8f504fc0e05`) at **`2026-12-26 03:35:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_quartic_field_boundary_trace_v1.pdf.tsr` certifies `3d_quartic_field_boundary_trace_v1.pdf` (SHA-256 `36351fed40c6913fb1c48e13374760a6217a416f7caca41ec05383bdf74a5f77`) at **`2026-12-26 03:35:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `aec259979a3f169f362420a457b8be31dfb71a8a573471494d74c8f504fc0e05`) — **Pending Bitcoin confirmation — submitted 2026-12-26 03:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_quartic_field_boundary_trace_v1.pdf.ots` certifies `3d_quartic_field_boundary_trace_v1.pdf` (SHA-256 `36351fed40c6913fb1c48e13374760a6217a416f7caca41ec05383bdf74a5f77`) — **Pending Bitcoin confirmation — submitted 2026-12-26 03:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25645977
- **GitHub:** https://github.com/david44hello/paper_3d-quartic-field-boundary-trace/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25645977`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d-quartic-field-boundary-trace/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d-quartic-field-boundary-trace`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d-quartic-field-boundary-trace (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_quartic_field_boundary_trace_v1.pdf` and `3d_quartic_field_boundary_trace_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
