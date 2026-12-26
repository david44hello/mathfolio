# Cryptographic Timestamp Proof — paper_planar-ising-particle-counting-mass-law (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_planar-ising-particle-counting-mass-law (v2)`
- **Proof Package Generated:** `2026-12-26 17:16:00 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `146720ce53c19195968944c9aebb24261ce87cee9aad963daeffe3d3f5d4b4e8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 17:15:54 UTC** (signed by DigiCert, serial `0x0438D7AACDC3A8D61C5465FEA5B09BB4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 17:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `planar_ising_particle_counting_mass_law_v2.pdf` | 444,288 | `bd9fdf822a7357c45646c8d53a44dcadd072eed97c9bb7a94d422bed9009717c` |
| `planar_ising_particle_counting_mass_law_v2.tex` | 56,427 | `aba9b5c638e55926c0a9aed41e51646f820fc8be66d032a57d8e2bcf405bcb98` |
| `planar_ising_particle_counting_mass_law_v2_source.zip` | 21,764 | `bbd69093f33b9f08a8d2c265295e0b28c9269538066116c703729250784b2a9f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `146720ce53c19195968944c9aebb24261ce87cee9aad963daeffe3d3f5d4b4e8`) at **`2026-12-26 17:15:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `planar_ising_particle_counting_mass_law_v2.pdf.tsr` certifies `planar_ising_particle_counting_mass_law_v2.pdf` (SHA-256 `bd9fdf822a7357c45646c8d53a44dcadd072eed97c9bb7a94d422bed9009717c`) at **`2026-12-26 17:15:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `146720ce53c19195968944c9aebb24261ce87cee9aad963daeffe3d3f5d4b4e8`) — **Pending Bitcoin confirmation — submitted 2026-12-26 17:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `planar_ising_particle_counting_mass_law_v2.pdf.ots` certifies `planar_ising_particle_counting_mass_law_v2.pdf` (SHA-256 `bd9fdf822a7357c45646c8d53a44dcadd072eed97c9bb7a94d422bed9009717c`) — **Pending Bitcoin confirmation — submitted 2026-12-26 17:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25662410
- **GitHub:** https://github.com/david44hello/paper_planar-ising-particle-counting-mass-law/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25662410`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_planar-ising-particle-counting-mass-law/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_planar-ising-particle-counting-mass-law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_planar-ising-particle-counting-mass-law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `planar_ising_particle_counting_mass_law_v2.pdf` and `planar_ising_particle_counting_mass_law_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
