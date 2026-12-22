# Cryptographic Timestamp Proof — paper_newtonian-hard-spheres-continuum-boltzmann-futures (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_newtonian-hard-spheres-continuum-boltzmann-futures (v1)`
- **Proof Package Generated:** `2026-12-20 17:21:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e7a34254e0999b6213cdedecd6c1c08f8052434067a16f2112cc5f714b5f3234`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-20 17:21:20 UTC** (signed by DigiCert, serial `0x7F69280E64E329A868CCB8834D24C186`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #980959 at 2026-12-20 17:44:32 UTC** (block hash `00000000000000000001cf61ef7b2c03ef8ab5c1ce13712a3af6139b7ef2a23f`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `newtonian_hard_spheres_continuum_boltzmann_futures_v1.pdf` | 485,483 | `9536462afc476cb41242bf7f94595a125c7770b9028dac1af0f5ef7cdd48859f` |
| `newtonian_hard_spheres_continuum_boltzmann_futures_v1.tex` | 86,635 | `19604d01d1cb2f51be82c9ac5d692176ea7c43db714c3b0520d4a04d0b60ad3d` |
| `newtonian_hard_spheres_continuum_boltzmann_futures_v1_source.zip` | 32,048 | `c125571f907811cdf2db39e977a8c8fa4b07f6722550f56260b721b55d7e8324` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e7a34254e0999b6213cdedecd6c1c08f8052434067a16f2112cc5f714b5f3234`) at **`2026-12-20 17:21:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `newtonian_hard_spheres_continuum_boltzmann_futures_v1.pdf.tsr` certifies `newtonian_hard_spheres_continuum_boltzmann_futures_v1.pdf` (SHA-256 `9536462afc476cb41242bf7f94595a125c7770b9028dac1af0f5ef7cdd48859f`) at **`2026-12-20 17:21:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e7a34254e0999b6213cdedecd6c1c08f8052434067a16f2112cc5f714b5f3234`) — **Confirmed in Bitcoin block #980959 at `2026-12-20 17:44:32 UTC`** (block `00000000000000000001cf61ef7b2c03ef8ab5c1ce13712a3af6139b7ef2a23f`).
- **OpenTimestamps (`.ots`):** `newtonian_hard_spheres_continuum_boltzmann_futures_v1.pdf.ots` certifies `newtonian_hard_spheres_continuum_boltzmann_futures_v1.pdf` (SHA-256 `9536462afc476cb41242bf7f94595a125c7770b9028dac1af0f5ef7cdd48859f`) — **Confirmed in Bitcoin block #980959 at `2026-12-20 17:44:32 UTC`** (block `00000000000000000001cf61ef7b2c03ef8ab5c1ce13712a3af6139b7ef2a23f`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25458216
- **GitHub:** https://github.com/david44hello/paper_newtonian-hard-spheres-continuum-boltzmann-futures/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25458216`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_newtonian-hard-spheres-continuum-boltzmann-futures/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_newtonian-hard-spheres-continuum-boltzmann-futures`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_newtonian-hard-spheres-continuum-boltzmann-futures (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `newtonian_hard_spheres_continuum_boltzmann_futures_v1.pdf` and `newtonian_hard_spheres_continuum_boltzmann_futures_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
