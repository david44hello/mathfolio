# Cryptographic Timestamp Proof — paper_navier_stokes_no_slip_singular_points (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_navier_stokes_no_slip_singular_points (v1)`
- **Proof Package Generated:** `2026-12-26 05:15:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3a051a1d6ef7de67de67e3d6426ccf7db1ff06769b6c5b5a63bcec4fb1dd91dc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 05:15:22 UTC** (signed by DigiCert, serial `0xC172820CAC4390CAACDBD0B3A89984D4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 05:15 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `navier_stokes_no_slip_singular_points_v1.pdf` | 399,963 | `4ed17a4626b9227774fd249a98a6d976cf47bb0c2c31a5266c6bae46b661f6b9` |
| `navier_stokes_no_slip_singular_points_v1.tex` | 36,209 | `4d3dde111009d76555ec7b469f6ea36db3ac13a75e34e44751540d987cd0cf54` |
| `navier_stokes_no_slip_singular_points_v1_source.zip` | 13,957 | `d97edc9f9792cd27061c4139529bea33e6a5d7203aaed50dc5c478c59f54921f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3a051a1d6ef7de67de67e3d6426ccf7db1ff06769b6c5b5a63bcec4fb1dd91dc`) at **`2026-12-26 05:15:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `navier_stokes_no_slip_singular_points_v1.pdf.tsr` certifies `navier_stokes_no_slip_singular_points_v1.pdf` (SHA-256 `4ed17a4626b9227774fd249a98a6d976cf47bb0c2c31a5266c6bae46b661f6b9`) at **`2026-12-26 05:15:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3a051a1d6ef7de67de67e3d6426ccf7db1ff06769b6c5b5a63bcec4fb1dd91dc`) — **Pending Bitcoin confirmation — submitted 2026-12-26 05:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `navier_stokes_no_slip_singular_points_v1.pdf.ots` certifies `navier_stokes_no_slip_singular_points_v1.pdf` (SHA-256 `4ed17a4626b9227774fd249a98a6d976cf47bb0c2c31a5266c6bae46b661f6b9`) — **Pending Bitcoin confirmation — submitted 2026-12-26 05:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25647337
- **GitHub:** https://github.com/david44hello/paper_navier_stokes_no_slip_singular_points/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25647337`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_navier_stokes_no_slip_singular_points/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_navier_stokes_no_slip_singular_points`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_navier_stokes_no_slip_singular_points (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `navier_stokes_no_slip_singular_points_v1.pdf` and `navier_stokes_no_slip_singular_points_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
