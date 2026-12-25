# Cryptographic Timestamp Proof — paper_superconductor_current_law (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_superconductor_current_law (v1)`
- **Proof Package Generated:** `2026-12-25 20:55:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ebb1bc05af370576a29291e8898e0abc192bfd197dfda29eb130c58646a809ef`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 20:55:22 UTC** (signed by DigiCert, serial `0x79FED62A1132B7E9D16F00F848DF01EF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981599 at 2026-12-25 21:15:04 UTC** (block hash `000000000000000000010cddfb5977b460c2682493a38109cbadbace4eeeda5c`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `superconductor_current_law_v1.pdf` | 820,460 | `9899f217808f64c27f90ee4981877f6fc028088be780e97e5c70935605e56985` |
| `superconductor_current_law_v1.tex` | 135,844 | `8d0be5808235c994751467a56f6e4b3b9bc30a1e08748ebff7facac3bd1129da` |
| `superconductor_current_law_v1_source.zip` | 118,821 | `e887785ac4b4f58377db27d89608e4f5ebf50749991700308c8bea2eed762b72` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ebb1bc05af370576a29291e8898e0abc192bfd197dfda29eb130c58646a809ef`) at **`2026-12-25 20:55:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `superconductor_current_law_v1.pdf.tsr` certifies `superconductor_current_law_v1.pdf` (SHA-256 `9899f217808f64c27f90ee4981877f6fc028088be780e97e5c70935605e56985`) at **`2026-12-25 20:55:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ebb1bc05af370576a29291e8898e0abc192bfd197dfda29eb130c58646a809ef`) — **Confirmed in Bitcoin block #981599 at `2026-12-25 21:15:04 UTC`** (block `000000000000000000010cddfb5977b460c2682493a38109cbadbace4eeeda5c`).
- **OpenTimestamps (`.ots`):** `superconductor_current_law_v1.pdf.ots` certifies `superconductor_current_law_v1.pdf` (SHA-256 `9899f217808f64c27f90ee4981877f6fc028088be780e97e5c70935605e56985`) — **Confirmed in Bitcoin block #981599 at `2026-12-25 21:15:04 UTC`** (block `000000000000000000010cddfb5977b460c2682493a38109cbadbace4eeeda5c`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25640502
- **GitHub:** https://github.com/david44hello/paper_superconductor_current_law/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25640502`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_superconductor_current_law/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_superconductor_current_law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_superconductor_current_law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `superconductor_current_law_v1.pdf` and `superconductor_current_law_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
