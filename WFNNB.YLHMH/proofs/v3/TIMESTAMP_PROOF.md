# Cryptographic Timestamp Proof — paper_morton-silverman-projective-plane-dynamical-lang (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_morton-silverman-projective-plane-dynamical-lang (v3)`
- **Proof Package Generated:** `2026-12-20 12:55:59 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6fb88c82668f29230587d0a96c5d0aaa2dd7ab61796fe579f1344e8ce61ace54`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-20 12:55:57 UTC** (signed by DigiCert, serial `0x64E4FB331510B7545EE86418EAB5CE69`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #980929 at 2026-12-20 13:23:47 UTC** (block hash `000000000000000000008bdca0d66b669933484662b6860d5a8ac99157839818`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `morton_silverman_projective_plane_dynamical_lang_v3.pdf` | 896,520 | `0f8b1e1a5701638becadf2d835b980abd22c9b71a001b85c2afc32058d79f4eb` |
| `morton_silverman_projective_plane_dynamical_lang_v3_source.zip` | 53,808 | `75ddd7181828344f44ee1eed9634a3cd08b04c919c6bfe97c26240f06e5d82dc` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6fb88c82668f29230587d0a96c5d0aaa2dd7ab61796fe579f1344e8ce61ace54`) at **`2026-12-20 12:55:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `morton_silverman_projective_plane_dynamical_lang_v3.pdf.tsr` certifies `morton_silverman_projective_plane_dynamical_lang_v3.pdf` (SHA-256 `0f8b1e1a5701638becadf2d835b980abd22c9b71a001b85c2afc32058d79f4eb`) at **`2026-12-20 12:55:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6fb88c82668f29230587d0a96c5d0aaa2dd7ab61796fe579f1344e8ce61ace54`) — **Confirmed in Bitcoin block #980929 at `2026-12-20 13:23:47 UTC`** (block `000000000000000000008bdca0d66b669933484662b6860d5a8ac99157839818`).
- **OpenTimestamps (`.ots`):** `morton_silverman_projective_plane_dynamical_lang_v3.pdf.ots` certifies `morton_silverman_projective_plane_dynamical_lang_v3.pdf` (SHA-256 `0f8b1e1a5701638becadf2d835b980abd22c9b71a001b85c2afc32058d79f4eb`) — **Confirmed in Bitcoin block #980929 at `2026-12-20 13:23:47 UTC`** (block `000000000000000000008bdca0d66b669933484662b6860d5a8ac99157839818`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25450857
- **GitHub:** https://github.com/david44hello/paper_morton-silverman-projective-plane-dynamical-lang/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25450857`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_morton-silverman-projective-plane-dynamical-lang/tree/v3`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_morton-silverman-projective-plane-dynamical-lang`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `morton_silverman_projective_plane_dynamical_lang_v3.pdf` and `morton_silverman_projective_plane_dynamical_lang_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
