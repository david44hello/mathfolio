# Cryptographic Timestamp Proof — paper_sign_fields_multiple_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_sign_fields_multiple_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-30 22:50:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e33c6988916024110da7ccd8a056a7029a8953df1a5f5bf86ad2afe6f991a9d3`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 22:50:06 UTC** (signed by DigiCert, serial `0x5B22AB09600DC5CDCA48205B130776EE`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982372 at 2026-12-30 23:01:54 UTC** (block hash `000000000000000000016461e5b1702c3c7ed994f452864ff8f0811b5b5687de`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `sign_fields_multiple_ergodic_averages_v1.pdf` | 821,269 | `64f7c6cda5d998d7e62bb5688154655ad429c1b9918f453810b1ebc3d513bea9` |
| `sign_fields_multiple_ergodic_averages_v1.tex` | 258,861 | `5392737a6b5d6c8dfced563da52b6e6dde239200fff3197c34db64f540497200` |
| `sign_fields_multiple_ergodic_averages_v1_source.zip` | 85,298 | `2060cdb4893e3d241b1b421173feb3e1555edd4f9edbcd07059facc050a38c0d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e33c6988916024110da7ccd8a056a7029a8953df1a5f5bf86ad2afe6f991a9d3`) at **`2026-12-30 22:50:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `sign_fields_multiple_ergodic_averages_v1.pdf.tsr` certifies `sign_fields_multiple_ergodic_averages_v1.pdf` (SHA-256 `64f7c6cda5d998d7e62bb5688154655ad429c1b9918f453810b1ebc3d513bea9`) at **`2026-12-30 22:50:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e33c6988916024110da7ccd8a056a7029a8953df1a5f5bf86ad2afe6f991a9d3`) — **Confirmed in Bitcoin block #982372 at `2026-12-30 23:01:54 UTC`** (block `000000000000000000016461e5b1702c3c7ed994f452864ff8f0811b5b5687de`).
- **OpenTimestamps (`.ots`):** `sign_fields_multiple_ergodic_averages_v1.pdf.ots` certifies `sign_fields_multiple_ergodic_averages_v1.pdf` (SHA-256 `64f7c6cda5d998d7e62bb5688154655ad429c1b9918f453810b1ebc3d513bea9`) — **Confirmed in Bitcoin block #982372 at `2026-12-30 23:01:54 UTC`** (block `000000000000000000016461e5b1702c3c7ed994f452864ff8f0811b5b5687de`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811169
- **GitHub:** https://github.com/david44hello/paper_sign_fields_multiple_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811169`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_sign_fields_multiple_ergodic_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_sign_fields_multiple_ergodic_averages`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `sign_fields_multiple_ergodic_averages_v1.pdf` and `sign_fields_multiple_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
