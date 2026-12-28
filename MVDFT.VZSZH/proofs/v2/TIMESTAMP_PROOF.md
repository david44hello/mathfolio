# Cryptographic Timestamp Proof — paper_meissner_flux_repulsive_hubbard (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_meissner_flux_repulsive_hubbard (v2)`
- **Proof Package Generated:** `2026-12-26 16:27:46 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9dd584ab75519648ab8b982499023dcfa2a76806bbd7a4b468849d1264615c9d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 16:27:40 UTC** (signed by DigiCert, serial `0x93372F5517CB198545E9A407364F2EFE`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981705 at 2026-12-26 16:40:57 UTC** (block hash `00000000000000000001444f47c9a16eb48d54d0ceeed0d41efef7c057bac718`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `meissner_flux_repulsive_hubbard_v2.pdf` | 777,222 | `c187d0818318a6470f3f435eeac265352016ca8dc87f0b1a4be567c90d328c1f` |
| `meissner_flux_repulsive_hubbard_v2.tex` | 218,797 | `9c2fbb0817ecad02992b250cc0925852e4d62e8467a9cbce53a8154ac8b06809` |
| `meissner_flux_repulsive_hubbard_v2_source.zip` | 69,251 | `7b559bccf08add90ec555ac896df79a176d90062f585e6d19b82f3fabf5c1e09` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9dd584ab75519648ab8b982499023dcfa2a76806bbd7a4b468849d1264615c9d`) at **`2026-12-26 16:27:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `meissner_flux_repulsive_hubbard_v2.pdf.tsr` certifies `meissner_flux_repulsive_hubbard_v2.pdf` (SHA-256 `c187d0818318a6470f3f435eeac265352016ca8dc87f0b1a4be567c90d328c1f`) at **`2026-12-26 16:27:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9dd584ab75519648ab8b982499023dcfa2a76806bbd7a4b468849d1264615c9d`) — **Confirmed in Bitcoin block #981705 at `2026-12-26 16:40:57 UTC`** (block `00000000000000000001444f47c9a16eb48d54d0ceeed0d41efef7c057bac718`).
- **OpenTimestamps (`.ots`):** `meissner_flux_repulsive_hubbard_v2.pdf.ots` certifies `meissner_flux_repulsive_hubbard_v2.pdf` (SHA-256 `c187d0818318a6470f3f435eeac265352016ca8dc87f0b1a4be567c90d328c1f`) — **Confirmed in Bitcoin block #981705 at `2026-12-26 16:40:57 UTC`** (block `00000000000000000001444f47c9a16eb48d54d0ceeed0d41efef7c057bac718`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25661112
- **GitHub:** https://github.com/david44hello/paper_meissner_flux_repulsive_hubbard/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25661112`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_meissner_flux_repulsive_hubbard/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_meissner_flux_repulsive_hubbard`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_meissner_flux_repulsive_hubbard (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `meissner_flux_repulsive_hubbard_v2.pdf` and `meissner_flux_repulsive_hubbard_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
