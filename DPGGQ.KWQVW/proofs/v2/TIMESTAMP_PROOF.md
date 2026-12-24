# Cryptographic Timestamp Proof — paper_2d-ising-phi4-magnetic-field-particles (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_2d-ising-phi4-magnetic-field-particles (v2)`
- **Proof Package Generated:** `2026-12-24 19:15:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `52c01b16f35ccb7e1c5773ba3596e85d66ba5920fecbe45edd9194c1ceca017b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 19:15:22 UTC** (signed by DigiCert, serial `0xB996C14A154A768995C77E49DF894D7E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 19:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `2d_ising_phi4_magnetic_field_particles_v2.pdf` | 903,118 | `d06b67930d2ba1c9e2ad212c364b3c5d2feed2b5cdf5baea03de01b49111e798` |
| `2d_ising_phi4_magnetic_field_particles_v2.tex` | 243,594 | `9995cd632defcb84de16eb8a38c280b82e8b22fac0e4e6e348f940ff5815f9df` |
| `2d_ising_phi4_magnetic_field_particles_v2_source.zip` | 77,428 | `3c6df1555bafecbf6505fac0ce006d934809b763f094d88408e552b63e5a7a0a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `52c01b16f35ccb7e1c5773ba3596e85d66ba5920fecbe45edd9194c1ceca017b`) at **`2026-12-24 19:15:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `2d_ising_phi4_magnetic_field_particles_v2.pdf.tsr` certifies `2d_ising_phi4_magnetic_field_particles_v2.pdf` (SHA-256 `d06b67930d2ba1c9e2ad212c364b3c5d2feed2b5cdf5baea03de01b49111e798`) at **`2026-12-24 19:15:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `52c01b16f35ccb7e1c5773ba3596e85d66ba5920fecbe45edd9194c1ceca017b`) — **Pending Bitcoin confirmation — submitted 2026-12-24 19:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `2d_ising_phi4_magnetic_field_particles_v2.pdf.ots` certifies `2d_ising_phi4_magnetic_field_particles_v2.pdf` (SHA-256 `d06b67930d2ba1c9e2ad212c364b3c5d2feed2b5cdf5baea03de01b49111e798`) — **Pending Bitcoin confirmation — submitted 2026-12-24 19:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25610937
- **GitHub:** https://github.com/david44hello/paper_2d-ising-phi4-magnetic-field-particles/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25610937`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_2d-ising-phi4-magnetic-field-particles/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_2d-ising-phi4-magnetic-field-particles`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_2d-ising-phi4-magnetic-field-particles (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `2d_ising_phi4_magnetic_field_particles_v2.pdf` and `2d_ising_phi4_magnetic_field_particles_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
