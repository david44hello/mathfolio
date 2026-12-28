# Cryptographic Timestamp Proof — paper_hadwiger_illumination_no_triple (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_no_triple (v2)`
- **Proof Package Generated:** `2026-12-28 18:35:52 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0db64de46a219a630a1c35a906153ccf98c715f4be025e1f557b6938180aa344`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 18:35:46 UTC** (signed by DigiCert, serial `0x645AAACBF50B9319A9DC29574B0F0E93`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982046 at 2026-12-28 18:41:45 UTC** (block hash `000000000000000000011720d1d84dd2f5f7b71cca8ee54248e68ae2ceba3e1f`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_no_triple_v2.pdf` | 533,398 | `17beac9411332da7f228142e21e85d3387235137e4871f91e29507ad8bd8ce50` |
| `hadwiger_illumination_no_triple_v2.tex` | 107,026 | `fc116d34192d9385c4bf4d7cacad19bfbca41ddca876cb3df77b0d1629f6595c` |
| `hadwiger_illumination_no_triple_v2_source.zip` | 37,891 | `db00fdf86cefafd7d64b37447332f73f6a9d37402b9fb3f61d82e8e47b15d6ab` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0db64de46a219a630a1c35a906153ccf98c715f4be025e1f557b6938180aa344`) at **`2026-12-28 18:35:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_no_triple_v2.pdf.tsr` certifies `hadwiger_illumination_no_triple_v2.pdf` (SHA-256 `17beac9411332da7f228142e21e85d3387235137e4871f91e29507ad8bd8ce50`) at **`2026-12-28 18:35:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0db64de46a219a630a1c35a906153ccf98c715f4be025e1f557b6938180aa344`) — **Confirmed in Bitcoin block #982046 at `2026-12-28 18:41:45 UTC`** (block `000000000000000000011720d1d84dd2f5f7b71cca8ee54248e68ae2ceba3e1f`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_no_triple_v2.pdf.ots` certifies `hadwiger_illumination_no_triple_v2.pdf` (SHA-256 `17beac9411332da7f228142e21e85d3387235137e4871f91e29507ad8bd8ce50`) — **Confirmed in Bitcoin block #982046 at `2026-12-28 18:41:45 UTC`** (block `000000000000000000011720d1d84dd2f5f7b71cca8ee54248e68ae2ceba3e1f`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25725662
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_no_triple/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25725662`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_no_triple/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_no_triple`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_no_triple (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_no_triple_v2.pdf` and `hadwiger_illumination_no_triple_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
