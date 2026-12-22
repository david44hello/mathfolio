# Cryptographic Timestamp Proof — paper_bsd_rank_cm_equivariant (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_bsd_rank_cm_equivariant (v1)`
- **Proof Package Generated:** `2026-12-21 15:09:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `58ea19921d752916e2238ba03db031167bec60d49c031630490f922e64e78aa2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-21 15:09:29 UTC** (signed by DigiCert, serial `0xBE10B6AAAB7E4688DFF749F8E53400FD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981080 at 2026-12-21 15:38:23 UTC** (block hash `00000000000000000001f5caf36f0b4591b6608187f4bfac4c4462591ad030ba`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `bsd_rank_cm_equivariant_v1.pdf` | 489,041 | `bc64b2f803a48d813bb4dc37cb095bc272457a4e017beebc70decf55ebbd8d57` |
| `bsd_rank_cm_equivariant_v1.tex` | 79,455 | `c7bb5c1373c2b7d2cccfc54b63db1057f8a677dfbcd72e2c48af442b90516d26` |
| `bsd_rank_cm_equivariant_v1_source.zip` | 29,700 | `4b8f57270ebe46e8f0082fff6402986a349b3204cac1d60e86c09c35b28d84cc` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `58ea19921d752916e2238ba03db031167bec60d49c031630490f922e64e78aa2`) at **`2026-12-21 15:09:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `bsd_rank_cm_equivariant_v1.pdf.tsr` certifies `bsd_rank_cm_equivariant_v1.pdf` (SHA-256 `bc64b2f803a48d813bb4dc37cb095bc272457a4e017beebc70decf55ebbd8d57`) at **`2026-12-21 15:09:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `58ea19921d752916e2238ba03db031167bec60d49c031630490f922e64e78aa2`) — **Confirmed in Bitcoin block #981080 at `2026-12-21 15:38:23 UTC`** (block `00000000000000000001f5caf36f0b4591b6608187f4bfac4c4462591ad030ba`).
- **OpenTimestamps (`.ots`):** `bsd_rank_cm_equivariant_v1.pdf.ots` certifies `bsd_rank_cm_equivariant_v1.pdf` (SHA-256 `bc64b2f803a48d813bb4dc37cb095bc272457a4e017beebc70decf55ebbd8d57`) — **Confirmed in Bitcoin block #981080 at `2026-12-21 15:38:23 UTC`** (block `00000000000000000001f5caf36f0b4591b6608187f4bfac4c4462591ad030ba`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25494520
- **GitHub:** https://github.com/david44hello/paper_bsd_rank_cm_equivariant/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25494520`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_bsd_rank_cm_equivariant/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_bsd_rank_cm_equivariant`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_bsd_rank_cm_equivariant (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `bsd_rank_cm_equivariant_v1.pdf` and `bsd_rank_cm_equivariant_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
