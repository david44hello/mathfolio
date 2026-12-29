# Cryptographic Timestamp Proof — paper_entropy_near_the_cube (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_entropy_near_the_cube (v2)`
- **Proof Package Generated:** `2026-12-29 07:35:54 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `04c943a69b4062fc4a599b45efdaa077d8ce248bf244020f6e5ad89d75a895c4`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 07:35:48 UTC** (signed by DigiCert, serial `0x350EF3D6BD3ED5001E884605955611EA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 07:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `entropy_near_the_cube_v2.pdf` | 490,660 | `9a0c10bbb360713f8c029199b192bd865d53c0c75faaef470e06e96f4067d2f9` |
| `entropy_near_the_cube_v2.tex` | 62,681 | `e1bfa8d0cde32daececf16b5bcbca02bb380e76bf202bf316c8648ef6fe588cd` |
| `entropy_near_the_cube_v2_source.zip` | 23,397 | `9125649d75b6158d8b924b028bad90287ed3a405dc6f98f4e2d4a83e4e22a20a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `04c943a69b4062fc4a599b45efdaa077d8ce248bf244020f6e5ad89d75a895c4`) at **`2026-12-29 07:35:48 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `entropy_near_the_cube_v2.pdf.tsr` certifies `entropy_near_the_cube_v2.pdf` (SHA-256 `9a0c10bbb360713f8c029199b192bd865d53c0c75faaef470e06e96f4067d2f9`) at **`2026-12-29 07:35:48 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `04c943a69b4062fc4a599b45efdaa077d8ce248bf244020f6e5ad89d75a895c4`) — **Pending Bitcoin confirmation — submitted 2026-12-29 07:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `entropy_near_the_cube_v2.pdf.ots` certifies `entropy_near_the_cube_v2.pdf` (SHA-256 `9a0c10bbb360713f8c029199b192bd865d53c0c75faaef470e06e96f4067d2f9`) — **Pending Bitcoin confirmation — submitted 2026-12-29 07:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25744081
- **GitHub:** https://github.com/david44hello/paper_entropy_near_the_cube/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25744081`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_entropy_near_the_cube/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_entropy_near_the_cube`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `entropy_near_the_cube_v2.pdf` and `entropy_near_the_cube_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
