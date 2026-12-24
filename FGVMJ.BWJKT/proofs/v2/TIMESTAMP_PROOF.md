# Cryptographic Timestamp Proof — paper_3d-ising-below-critical-field-particles (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d-ising-below-critical-field-particles (v2)`
- **Proof Package Generated:** `2026-12-24 19:15:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ac493fed6c27c68367e327ea21f9622670de743f2a8384b39e4c21a8a0f83bd4`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 19:15:20 UTC** (signed by DigiCert, serial `0x08357C74BD096D0ED5F2C2EFA78E14B1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 19:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_ising_below_critical_field_particles_v2.pdf` | 752,052 | `400a675c5b354cdb8f6dc429207cb52f253b112745a46bb51daddc7087364841` |
| `3d_ising_below_critical_field_particles_v2.tex` | 182,165 | `4e931a88089e05d1ee93b9917253b378186bf29fc278c32882ef79321149ea05` |
| `3d_ising_below_critical_field_particles_v2_source.zip` | 56,325 | `0cfa71b32be4619f6bce4d58f72ac38e5dd3b5a1235e4484b415a4dabdfd7ecf` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ac493fed6c27c68367e327ea21f9622670de743f2a8384b39e4c21a8a0f83bd4`) at **`2026-12-24 19:15:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_ising_below_critical_field_particles_v2.pdf.tsr` certifies `3d_ising_below_critical_field_particles_v2.pdf` (SHA-256 `400a675c5b354cdb8f6dc429207cb52f253b112745a46bb51daddc7087364841`) at **`2026-12-24 19:15:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ac493fed6c27c68367e327ea21f9622670de743f2a8384b39e4c21a8a0f83bd4`) — **Pending Bitcoin confirmation — submitted 2026-12-24 19:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_ising_below_critical_field_particles_v2.pdf.ots` certifies `3d_ising_below_critical_field_particles_v2.pdf` (SHA-256 `400a675c5b354cdb8f6dc429207cb52f253b112745a46bb51daddc7087364841`) — **Pending Bitcoin confirmation — submitted 2026-12-24 19:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25610560
- **GitHub:** https://github.com/david44hello/paper_3d-ising-below-critical-field-particles/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25610560`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d-ising-below-critical-field-particles/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_3d-ising-below-critical-field-particles`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d-ising-below-critical-field-particles (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_ising_below_critical_field_particles_v2.pdf` and `3d_ising_below_critical_field_particles_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
