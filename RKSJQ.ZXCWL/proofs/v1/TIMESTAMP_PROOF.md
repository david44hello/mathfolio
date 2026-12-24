# Cryptographic Timestamp Proof — paper_2d-ising-field-particles (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_2d-ising-field-particles (v1)`
- **Proof Package Generated:** `2026-12-24 14:48:36 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ed6b9055d2526e63a73ac5ed2e00571552ba9039985f73a94f879248dfeca17d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 14:48:30 UTC** (signed by DigiCert, serial `0x3A93337E33BD74693C560C41733F4822`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 14:48 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `2d_ising_field_particles_v1.pdf` | 468,154 | `deec7ea97302834bd9660607b9cd5e15a0faea9bf8fd1b0d8c904a8dcf1cb18a` |
| `2d_ising_field_particles_v1.tex` | 48,143 | `f59ade36d916503c6032ac0620dbbf3e8dd98e966f473c432cbcb8d51f8fd735` |
| `2d_ising_field_particles_v1_source.zip` | 17,064 | `74b42e44f5da2d52cfb2c755c8b2e93cf3be78e80931ebf6d8101e8764ab7299` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ed6b9055d2526e63a73ac5ed2e00571552ba9039985f73a94f879248dfeca17d`) at **`2026-12-24 14:48:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `2d_ising_field_particles_v1.pdf.tsr` certifies `2d_ising_field_particles_v1.pdf` (SHA-256 `deec7ea97302834bd9660607b9cd5e15a0faea9bf8fd1b0d8c904a8dcf1cb18a`) at **`2026-12-24 14:48:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ed6b9055d2526e63a73ac5ed2e00571552ba9039985f73a94f879248dfeca17d`) — **Pending Bitcoin confirmation — submitted 2026-12-24 14:48 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `2d_ising_field_particles_v1.pdf.ots` certifies `2d_ising_field_particles_v1.pdf` (SHA-256 `deec7ea97302834bd9660607b9cd5e15a0faea9bf8fd1b0d8c904a8dcf1cb18a`) — **Pending Bitcoin confirmation — submitted 2026-12-24 14:48 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25604414
- **GitHub:** https://github.com/david44hello/paper_2d-ising-field-particles/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25604414`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_2d-ising-field-particles/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_2d-ising-field-particles`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_2d-ising-field-particles (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `2d_ising_field_particles_v1.pdf` and `2d_ising_field_particles_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
