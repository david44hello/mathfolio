# Cryptographic Timestamp Proof — paper_axial_dipole_dynamo_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_axial_dipole_dynamo_bounds (v1)`
- **Proof Package Generated:** `2026-12-28 21:55:24 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6f8954110999025c55e97a4c1bff58aba02df1b82de525ad6d8a30bd76cce107`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 21:55:18 UTC** (signed by DigiCert, serial `0x4C4D33C827C5165255674339E7F2FA32`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 21:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `axial_dipole_dynamo_bounds_v1.pdf` | 901,101 | `bca09fc4e4e23939af26040cd5518d413be50b58014d666018c9b494a9570016` |
| `axial_dipole_dynamo_bounds_v1.tex` | 161,677 | `ce9b018871d1af03adac059e0588737d8e1bdb6c8a0efd0834b0f54e9086a5e9` |
| `axial_dipole_dynamo_bounds_v1_source.zip` | 143,653 | `b58b95c57c0ea73693e6e3556c08628f9a207a88846432c78e7a98994a5af03d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6f8954110999025c55e97a4c1bff58aba02df1b82de525ad6d8a30bd76cce107`) at **`2026-12-28 21:55:18 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `axial_dipole_dynamo_bounds_v1.pdf.tsr` certifies `axial_dipole_dynamo_bounds_v1.pdf` (SHA-256 `bca09fc4e4e23939af26040cd5518d413be50b58014d666018c9b494a9570016`) at **`2026-12-28 21:55:18 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6f8954110999025c55e97a4c1bff58aba02df1b82de525ad6d8a30bd76cce107`) — **Pending Bitcoin confirmation — submitted 2026-12-28 21:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `axial_dipole_dynamo_bounds_v1.pdf.ots` certifies `axial_dipole_dynamo_bounds_v1.pdf` (SHA-256 `bca09fc4e4e23939af26040cd5518d413be50b58014d666018c9b494a9570016`) — **Pending Bitcoin confirmation — submitted 2026-12-28 21:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25730286
- **GitHub:** https://github.com/david44hello/paper_axial_dipole_dynamo_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25730286`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_axial_dipole_dynamo_bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_axial_dipole_dynamo_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_axial_dipole_dynamo_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `axial_dipole_dynamo_bounds_v1.pdf` and `axial_dipole_dynamo_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
