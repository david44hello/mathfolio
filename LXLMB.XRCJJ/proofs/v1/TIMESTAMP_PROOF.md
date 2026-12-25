# Cryptographic Timestamp Proof — paper_continuum-ising-phi4-analytic-mass (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_continuum-ising-phi4-analytic-mass (v1)`
- **Proof Package Generated:** `2026-12-25 18:01:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `aa4a5a8b0383cfcacabb5d8aab0cdb5ccf8270855b034fecd55ed1984a1b4b20`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 18:01:21 UTC** (signed by DigiCert, serial `0x0C7B67FB2B3DBD0B24949B17F18B0A12`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 18:01 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `continuum_ising_phi4_analytic_mass_v1.pdf` | 596,987 | `6a0e6a6cb92a2822e819dd2d44051674614774807f4eec2471127c8fb4450d81` |
| `continuum_ising_phi4_analytic_mass_v1.tex` | 105,258 | `212a409fd3d839b68432fb0a53915952f78a884bb2ea8cd3ad2a7c2ba37ef8a4` |
| `continuum_ising_phi4_analytic_mass_v1_source.zip` | 32,386 | `9b3e02fe7ae070b5bafe0b7039e6f5dfaffdd5f0cf7bf1a9e2b3f9865fb1970e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `aa4a5a8b0383cfcacabb5d8aab0cdb5ccf8270855b034fecd55ed1984a1b4b20`) at **`2026-12-25 18:01:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `continuum_ising_phi4_analytic_mass_v1.pdf.tsr` certifies `continuum_ising_phi4_analytic_mass_v1.pdf` (SHA-256 `6a0e6a6cb92a2822e819dd2d44051674614774807f4eec2471127c8fb4450d81`) at **`2026-12-25 18:01:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `aa4a5a8b0383cfcacabb5d8aab0cdb5ccf8270855b034fecd55ed1984a1b4b20`) — **Pending Bitcoin confirmation — submitted 2026-12-25 18:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `continuum_ising_phi4_analytic_mass_v1.pdf.ots` certifies `continuum_ising_phi4_analytic_mass_v1.pdf` (SHA-256 `6a0e6a6cb92a2822e819dd2d44051674614774807f4eec2471127c8fb4450d81`) — **Pending Bitcoin confirmation — submitted 2026-12-25 18:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25637135
- **GitHub:** https://github.com/david44hello/paper_continuum-ising-phi4-analytic-mass/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25637135`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_continuum-ising-phi4-analytic-mass/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_continuum-ising-phi4-analytic-mass`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_continuum-ising-phi4-analytic-mass (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `continuum_ising_phi4_analytic_mass_v1.pdf` and `continuum_ising_phi4_analytic_mass_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
