# Cryptographic Timestamp Proof — paper_3d-ising-critical-field-particles (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d-ising-critical-field-particles (v1)`
- **Proof Package Generated:** `2026-12-24 12:15:17 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `bb4b3408d78dd20764d1b6d75d9b19c3d799e071fd7e9e65d436093db8a7cbc5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 12:15:11 UTC** (signed by DigiCert, serial `0xAE0E07C6E491B35AE88946594D0C65A4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 12:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_ising_critical_field_particles_v1.pdf` | 459,049 | `958c58be8a2cd9d6a51f84d6654aabfbc7cd5d7eb0f4ec3d41da76cbb10629f3` |
| `3d_ising_critical_field_particles_v1.tex` | 37,263 | `50221017a938a5fd97f7027d5dd3fc42e3afd546ad58867affef8f9610681685` |
| `3d_ising_critical_field_particles_v1_source.zip` | 13,265 | `aadf3f6b6c783122224db644cdc5183c3037c15e72ec802a06d51d333352b5a4` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `bb4b3408d78dd20764d1b6d75d9b19c3d799e071fd7e9e65d436093db8a7cbc5`) at **`2026-12-24 12:15:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_ising_critical_field_particles_v1.pdf.tsr` certifies `3d_ising_critical_field_particles_v1.pdf` (SHA-256 `958c58be8a2cd9d6a51f84d6654aabfbc7cd5d7eb0f4ec3d41da76cbb10629f3`) at **`2026-12-24 12:15:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `bb4b3408d78dd20764d1b6d75d9b19c3d799e071fd7e9e65d436093db8a7cbc5`) — **Pending Bitcoin confirmation — submitted 2026-12-24 12:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_ising_critical_field_particles_v1.pdf.ots` certifies `3d_ising_critical_field_particles_v1.pdf` (SHA-256 `958c58be8a2cd9d6a51f84d6654aabfbc7cd5d7eb0f4ec3d41da76cbb10629f3`) — **Pending Bitcoin confirmation — submitted 2026-12-24 12:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25599235
- **GitHub:** https://github.com/david44hello/paper_3d-ising-critical-field-particles/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25599235`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d-ising-critical-field-particles/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d-ising-critical-field-particles`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d-ising-critical-field-particles (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_ising_critical_field_particles_v1.pdf` and `3d_ising_critical_field_particles_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
