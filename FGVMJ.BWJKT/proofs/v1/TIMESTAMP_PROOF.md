# Cryptographic Timestamp Proof — paper_3d-ising-below-critical-field-particles (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d-ising-below-critical-field-particles (v1)`
- **Proof Package Generated:** `2026-12-24 15:25:22 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2f6f05d72ddbdb912c7d9e5569758ba7e76e32d7ff5988e2512bdfa57a91e13d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 15:25:15 UTC** (signed by DigiCert, serial `0x82EE9AB8BE208D12F6E4D50A9AA63D83`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 15:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_ising_below_critical_field_particles_v1.pdf` | 670,225 | `3e0bc225021fc52294b3e85914d3c9e48e57959368027472ff85e27d2b1e33e2` |
| `3d_ising_below_critical_field_particles_v1.tex` | 147,756 | `00bd674a2ae5049a361ac5fde9b1f51fd39d7dea699f32deda5cd6a152cc7b89` |
| `3d_ising_below_critical_field_particles_v1_source.zip` | 45,832 | `e2acb19c8f26771bda6ecc52eb7725f0e17268ea4af939d198f0f6fea56b1775` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2f6f05d72ddbdb912c7d9e5569758ba7e76e32d7ff5988e2512bdfa57a91e13d`) at **`2026-12-24 15:25:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_ising_below_critical_field_particles_v1.pdf.tsr` certifies `3d_ising_below_critical_field_particles_v1.pdf` (SHA-256 `3e0bc225021fc52294b3e85914d3c9e48e57959368027472ff85e27d2b1e33e2`) at **`2026-12-24 15:25:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2f6f05d72ddbdb912c7d9e5569758ba7e76e32d7ff5988e2512bdfa57a91e13d`) — **Pending Bitcoin confirmation — submitted 2026-12-24 15:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_ising_below_critical_field_particles_v1.pdf.ots` certifies `3d_ising_below_critical_field_particles_v1.pdf` (SHA-256 `3e0bc225021fc52294b3e85914d3c9e48e57959368027472ff85e27d2b1e33e2`) — **Pending Bitcoin confirmation — submitted 2026-12-24 15:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25604670
- **GitHub:** https://github.com/david44hello/paper_3d-ising-below-critical-field-particles/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25604670`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d-ising-below-critical-field-particles/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d-ising-below-critical-field-particles`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_ising_below_critical_field_particles_v1.pdf` and `3d_ising_below_critical_field_particles_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
