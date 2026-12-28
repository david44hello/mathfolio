# Cryptographic Timestamp Proof — paper_quantum_van_der_waals_self_bound (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_quantum_van_der_waals_self_bound (v1)`
- **Proof Package Generated:** `2026-12-26 13:20:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4d345cd0318b3b976decf8e6a25c73dd07b414d5be77c286db552a858de2b6cc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 13:20:20 UTC** (signed by DigiCert, serial `0x8C72FFF222CEE3FBA3DB159F3BE593C4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981689 at 2026-12-26 13:32:07 UTC** (block hash `000000000000000000018567aad4cec4efffaed57016c699734ca6d507146fab`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `quantum_van_der_waals_self_bound_v1.pdf` | 643,453 | `017d83fe2f3a3d882a3ddf077a0197cd804139f48979194d9dc7b34769e8910e` |
| `quantum_van_der_waals_self_bound_v1.tex` | 145,422 | `9cf7958537193ff1923e188f1600f6cab65129ee4765104291665d746144c8bf` |
| `quantum_van_der_waals_self_bound_v1_source.zip` | 44,018 | `2a84e8c456be8f3c98c6ee8258a00f209d200f23d98764d0cba17685b3e48208` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4d345cd0318b3b976decf8e6a25c73dd07b414d5be77c286db552a858de2b6cc`) at **`2026-12-26 13:20:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `quantum_van_der_waals_self_bound_v1.pdf.tsr` certifies `quantum_van_der_waals_self_bound_v1.pdf` (SHA-256 `017d83fe2f3a3d882a3ddf077a0197cd804139f48979194d9dc7b34769e8910e`) at **`2026-12-26 13:20:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4d345cd0318b3b976decf8e6a25c73dd07b414d5be77c286db552a858de2b6cc`) — **Confirmed in Bitcoin block #981689 at `2026-12-26 13:32:07 UTC`** (block `000000000000000000018567aad4cec4efffaed57016c699734ca6d507146fab`).
- **OpenTimestamps (`.ots`):** `quantum_van_der_waals_self_bound_v1.pdf.ots` certifies `quantum_van_der_waals_self_bound_v1.pdf` (SHA-256 `017d83fe2f3a3d882a3ddf077a0197cd804139f48979194d9dc7b34769e8910e`) — **Confirmed in Bitcoin block #981689 at `2026-12-26 13:32:07 UTC`** (block `000000000000000000018567aad4cec4efffaed57016c699734ca6d507146fab`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25657239
- **GitHub:** https://github.com/david44hello/paper_quantum_van_der_waals_self_bound/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25657239`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_quantum_van_der_waals_self_bound/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_quantum_van_der_waals_self_bound`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_quantum_van_der_waals_self_bound (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `quantum_van_der_waals_self_bound_v1.pdf` and `quantum_van_der_waals_self_bound_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
