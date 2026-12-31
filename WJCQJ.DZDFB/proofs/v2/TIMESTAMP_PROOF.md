# Cryptographic Timestamp Proof — paper_boltzmann_renormalized_mass_entropy (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_boltzmann_renormalized_mass_entropy (v2)`
- **Proof Package Generated:** `2026-12-31 04:05:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0cdcb1c47a23fb7ffaa3cc6378d42615f2638ed4ea99352aa89bbe7d517d1784`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:05:07 UTC** (signed by DigiCert, serial `0xC121653DE90E975E094EA5B164A7AC8A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982400 at 2026-12-31 04:39:14 UTC** (block hash `000000000000000000006be893cbc9fc3284db19d178ab25e2381f4b54b7547f`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `boltzmann_renormalized_mass_entropy_v2.pdf` | 830,194 | `65508296c4c78f70fd2cb97c93b7a11ee42922c0bc7430161d7b8325403cbbce` |
| `boltzmann_renormalized_mass_entropy_v2.tex` | 217,456 | `bac09d204942aebe5070634f4ed471f12ab3c11f6c1d54dcc3068e1214ca7225` |
| `boltzmann_renormalized_mass_entropy_v2_source.zip` | 65,827 | `aca3ce0717bc0f7173667e1721e2ca1ba45383814be69acb57071fe5aea5457c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0cdcb1c47a23fb7ffaa3cc6378d42615f2638ed4ea99352aa89bbe7d517d1784`) at **`2026-12-31 04:05:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `boltzmann_renormalized_mass_entropy_v2.pdf.tsr` certifies `boltzmann_renormalized_mass_entropy_v2.pdf` (SHA-256 `65508296c4c78f70fd2cb97c93b7a11ee42922c0bc7430161d7b8325403cbbce`) at **`2026-12-31 04:05:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0cdcb1c47a23fb7ffaa3cc6378d42615f2638ed4ea99352aa89bbe7d517d1784`) — **Confirmed in Bitcoin block #982400 at `2026-12-31 04:39:14 UTC`** (block `000000000000000000006be893cbc9fc3284db19d178ab25e2381f4b54b7547f`).
- **OpenTimestamps (`.ots`):** `boltzmann_renormalized_mass_entropy_v2.pdf.ots` certifies `boltzmann_renormalized_mass_entropy_v2.pdf` (SHA-256 `65508296c4c78f70fd2cb97c93b7a11ee42922c0bc7430161d7b8325403cbbce`) — **Confirmed in Bitcoin block #982400 at `2026-12-31 04:39:14 UTC`** (block `000000000000000000006be893cbc9fc3284db19d178ab25e2381f4b54b7547f`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25820903
- **GitHub:** https://github.com/david44hello/paper_boltzmann_renormalized_mass_entropy/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25820903`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_boltzmann_renormalized_mass_entropy/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_boltzmann_renormalized_mass_entropy`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_boltzmann_renormalized_mass_entropy (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `boltzmann_renormalized_mass_entropy_v2.pdf` and `boltzmann_renormalized_mass_entropy_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
