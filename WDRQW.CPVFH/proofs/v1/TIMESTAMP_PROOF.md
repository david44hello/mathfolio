# Cryptographic Timestamp Proof — paper_d4_dense_sections_parallel_lines (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_d4_dense_sections_parallel_lines (v1)`
- **Proof Package Generated:** `2026-12-30 04:15:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6378dbcee60954190e86e7c7eba70f72c453381fb7f68f24caa0f562ecc50b2e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 04:15:08 UTC** (signed by DigiCert, serial `0xEAB259E50421F6BAC8E5D0E001AAD8B4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 04:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `d4_dense_sections_parallel_lines_v1.pdf` | 1,807,797 | `913e1338619d14ef0ae9aba20d21d372931fe0252dba17d0159eaacc30124737` |
| `d4_dense_sections_parallel_lines_v1.tex` | 816,437 | `85daa93217c76842175a9d642767bf9498779b4364a1a4d3a7791cbd1329663f` |
| `d4_dense_sections_parallel_lines_v1_source.zip` | 266,318 | `85179016f4faccf9dc96f42a88b175d13f4e4fc1ced0e2db3c9c23956f8c8b1f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6378dbcee60954190e86e7c7eba70f72c453381fb7f68f24caa0f562ecc50b2e`) at **`2026-12-30 04:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `d4_dense_sections_parallel_lines_v1.pdf.tsr` certifies `d4_dense_sections_parallel_lines_v1.pdf` (SHA-256 `913e1338619d14ef0ae9aba20d21d372931fe0252dba17d0159eaacc30124737`) at **`2026-12-30 04:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6378dbcee60954190e86e7c7eba70f72c453381fb7f68f24caa0f562ecc50b2e`) — **Pending Bitcoin confirmation — submitted 2026-12-30 04:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `d4_dense_sections_parallel_lines_v1.pdf.ots` certifies `d4_dense_sections_parallel_lines_v1.pdf` (SHA-256 `913e1338619d14ef0ae9aba20d21d372931fe0252dba17d0159eaacc30124737`) — **Pending Bitcoin confirmation — submitted 2026-12-30 04:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25775817
- **GitHub:** https://github.com/david44hello/paper_d4_dense_sections_parallel_lines/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25775817`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_d4_dense_sections_parallel_lines/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_d4_dense_sections_parallel_lines`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_d4_dense_sections_parallel_lines (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `d4_dense_sections_parallel_lines_v1.pdf` and `d4_dense_sections_parallel_lines_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
