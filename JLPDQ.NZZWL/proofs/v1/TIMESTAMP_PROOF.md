# Cryptographic Timestamp Proof — paper_planar-ising-particle-counting-mass-law (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_planar-ising-particle-counting-mass-law (v1)`
- **Proof Package Generated:** `2026-12-26 03:55:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `da43406a96893045acd0b7f9d65025b1e4c80912f680cbc8a1f6cdd810490f3e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 03:55:19 UTC** (signed by DigiCert, serial `0x5C974B412B312D7128C9453780D5F42C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 03:55 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `planar_ising_particle_counting_mass_law_v1.pdf` | 441,866 | `a3e072d8125ba2f0a2b84bbb09e7f38f922642272d78fa1ab5cdd8c0306f720c` |
| `planar_ising_particle_counting_mass_law_v1.tex` | 54,898 | `5c1986b7b8be562b0c9431df2234830d2eaa8e70b05e24e76f0c5efbc20e59a1` |
| `planar_ising_particle_counting_mass_law_v1_source.zip` | 21,246 | `a97bb8bb4a3e4b0c1c4eafa3b490ae2d359cc13b0965e6ed9e2fae32a309d518` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `da43406a96893045acd0b7f9d65025b1e4c80912f680cbc8a1f6cdd810490f3e`) at **`2026-12-26 03:55:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `planar_ising_particle_counting_mass_law_v1.pdf.tsr` certifies `planar_ising_particle_counting_mass_law_v1.pdf` (SHA-256 `a3e072d8125ba2f0a2b84bbb09e7f38f922642272d78fa1ab5cdd8c0306f720c`) at **`2026-12-26 03:55:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `da43406a96893045acd0b7f9d65025b1e4c80912f680cbc8a1f6cdd810490f3e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 03:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `planar_ising_particle_counting_mass_law_v1.pdf.ots` certifies `planar_ising_particle_counting_mass_law_v1.pdf` (SHA-256 `a3e072d8125ba2f0a2b84bbb09e7f38f922642272d78fa1ab5cdd8c0306f720c`) — **Pending Bitcoin confirmation — submitted 2026-12-26 03:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25646086
- **GitHub:** https://github.com/david44hello/paper_planar-ising-particle-counting-mass-law/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25646086`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_planar-ising-particle-counting-mass-law/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_planar-ising-particle-counting-mass-law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_planar-ising-particle-counting-mass-law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `planar_ising_particle_counting_mass_law_v1.pdf` and `planar_ising_particle_counting_mass_law_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
