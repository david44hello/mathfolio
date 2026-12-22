# Cryptographic Timestamp Proof — paper_oka-surfaces-complete (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_oka-surfaces-complete (v3)`
- **Proof Package Generated:** `2026-12-20 12:55:46 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f43fd3acf3353d5b37d1a70a514acbf37ee306701c40aaa26ce897eaf8d7c97d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-20 12:55:40 UTC** (signed by DigiCert, serial `0x3C263010428081A0E20FC556AB510610`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #980929 at 2026-12-20 13:23:47 UTC** (block hash `000000000000000000008bdca0d66b669933484662b6860d5a8ac99157839818`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `oka_surfaces_complete_v3.pdf` | 746,921 | `aef6bc55074f849065f6dd5c11c3d93e90bc5e89ff42110594bb256d90cd3c7c` |
| `oka_surfaces_complete_v3_source.zip` | 40,443 | `586d56614f6d6986e4ba96de145c0647fd9ab77371def1a7b2228d33c6527239` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f43fd3acf3353d5b37d1a70a514acbf37ee306701c40aaa26ce897eaf8d7c97d`) at **`2026-12-20 12:55:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `oka_surfaces_complete_v3.pdf.tsr` certifies `oka_surfaces_complete_v3.pdf` (SHA-256 `aef6bc55074f849065f6dd5c11c3d93e90bc5e89ff42110594bb256d90cd3c7c`) at **`2026-12-20 12:55:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f43fd3acf3353d5b37d1a70a514acbf37ee306701c40aaa26ce897eaf8d7c97d`) — **Confirmed in Bitcoin block #980929 at `2026-12-20 13:23:47 UTC`** (block `000000000000000000008bdca0d66b669933484662b6860d5a8ac99157839818`).
- **OpenTimestamps (`.ots`):** `oka_surfaces_complete_v3.pdf.ots` certifies `oka_surfaces_complete_v3.pdf` (SHA-256 `aef6bc55074f849065f6dd5c11c3d93e90bc5e89ff42110594bb256d90cd3c7c`) — **Confirmed in Bitcoin block #980929 at `2026-12-20 13:23:47 UTC`** (block `000000000000000000008bdca0d66b669933484662b6860d5a8ac99157839818`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25450856
- **GitHub:** https://github.com/david44hello/paper_oka-surfaces-complete/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25450856`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_oka-surfaces-complete/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_oka-surfaces-complete`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `oka_surfaces_complete_v3.pdf` and `oka_surfaces_complete_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
