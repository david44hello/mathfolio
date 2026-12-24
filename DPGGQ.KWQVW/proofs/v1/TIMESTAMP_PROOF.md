# Cryptographic Timestamp Proof — paper_2d-ising-phi4-magnetic-field-particles (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_2d-ising-phi4-magnetic-field-particles (v1)`
- **Proof Package Generated:** `2026-12-24 15:20:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5c846a7b3ab9ade3f066175b168f68c3d33772c673e5f7afe98aeab3f13911c7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 15:20:21 UTC** (signed by DigiCert, serial `0x4E83B4B37717815EA951D7F0EA3FD0DB`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 15:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `2d_ising_phi4_magnetic_field_particles_v1.pdf` | 640,223 | `b21bb1d1dc261d131649e818c6ef94132ce0496fe7c580c3ef9c63896cbb481b` |
| `2d_ising_phi4_magnetic_field_particles_v1.tex` | 118,193 | `f41a8746e66dc2a5b5efc7b7f8ce755b34efc99ca2c8d920fc21480f3c14d48d` |
| `2d_ising_phi4_magnetic_field_particles_v1_source.zip` | 38,322 | `7604de6ee761439b13405d8a13fa8f32da7d43af37c0b7cbe9420d7bbcb606ce` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5c846a7b3ab9ade3f066175b168f68c3d33772c673e5f7afe98aeab3f13911c7`) at **`2026-12-24 15:20:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `2d_ising_phi4_magnetic_field_particles_v1.pdf.tsr` certifies `2d_ising_phi4_magnetic_field_particles_v1.pdf` (SHA-256 `b21bb1d1dc261d131649e818c6ef94132ce0496fe7c580c3ef9c63896cbb481b`) at **`2026-12-24 15:20:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5c846a7b3ab9ade3f066175b168f68c3d33772c673e5f7afe98aeab3f13911c7`) — **Pending Bitcoin confirmation — submitted 2026-12-24 15:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `2d_ising_phi4_magnetic_field_particles_v1.pdf.ots` certifies `2d_ising_phi4_magnetic_field_particles_v1.pdf` (SHA-256 `b21bb1d1dc261d131649e818c6ef94132ce0496fe7c580c3ef9c63896cbb481b`) — **Pending Bitcoin confirmation — submitted 2026-12-24 15:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25604529
- **GitHub:** https://github.com/david44hello/paper_2d-ising-phi4-magnetic-field-particles/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25604529`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_2d-ising-phi4-magnetic-field-particles/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_2d-ising-phi4-magnetic-field-particles`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_2d-ising-phi4-magnetic-field-particles (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `2d_ising_phi4_magnetic_field_particles_v1.pdf` and `2d_ising_phi4_magnetic_field_particles_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
