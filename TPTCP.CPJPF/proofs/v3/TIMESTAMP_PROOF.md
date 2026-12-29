# Cryptographic Timestamp Proof — paper_navier_stokes_closed_manifold_singular_points (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_navier_stokes_closed_manifold_singular_points (v3)`
- **Proof Package Generated:** `2026-12-29 02:55:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7f3ce0da58b0973c8111f93421838374c966cb3601483262cd18e63b0966447f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 02:55:27 UTC** (signed by DigiCert, serial `0x7509B83553D70B303451C1742F99107E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 02:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `navier_stokes_closed_manifold_singular_points_v3.pdf` | 569,418 | `e0b205157b0f6e596b7731a7c6e370bb9fb5837b705aa7a90725c27fc88521be` |
| `navier_stokes_closed_manifold_singular_points_v3.tex` | 61,887 | `89f1ff29ba68bf26eae029975809455349df1a4780b45910ec2410717d1ba7f7` |
| `navier_stokes_closed_manifold_singular_points_v3_source.zip` | 108,975 | `dc1ab7f73a116d31ad06a7316aea95388c8e6fa32d29a8894a20f74ebb69dac8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7f3ce0da58b0973c8111f93421838374c966cb3601483262cd18e63b0966447f`) at **`2026-12-29 02:55:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `navier_stokes_closed_manifold_singular_points_v3.pdf.tsr` certifies `navier_stokes_closed_manifold_singular_points_v3.pdf` (SHA-256 `e0b205157b0f6e596b7731a7c6e370bb9fb5837b705aa7a90725c27fc88521be`) at **`2026-12-29 02:55:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7f3ce0da58b0973c8111f93421838374c966cb3601483262cd18e63b0966447f`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `navier_stokes_closed_manifold_singular_points_v3.pdf.ots` certifies `navier_stokes_closed_manifold_singular_points_v3.pdf` (SHA-256 `e0b205157b0f6e596b7731a7c6e370bb9fb5837b705aa7a90725c27fc88521be`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25736278
- **GitHub:** https://github.com/david44hello/paper_navier_stokes_closed_manifold_singular_points/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25736278`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_navier_stokes_closed_manifold_singular_points/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_navier_stokes_closed_manifold_singular_points`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_navier_stokes_closed_manifold_singular_points (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `navier_stokes_closed_manifold_singular_points_v3.pdf` and `navier_stokes_closed_manifold_singular_points_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
