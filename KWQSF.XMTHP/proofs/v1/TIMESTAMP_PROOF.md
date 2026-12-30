# Cryptographic Timestamp Proof — paper_d4_checkerboard_grids_projected_gram (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_d4_checkerboard_grids_projected_gram (v1)`
- **Proof Package Generated:** `2026-12-30 04:35:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e9e24b3aceb3937b8dcb1d5f12a3d184a7b0aff01b1ff2c005f8f431c6e16d92`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 04:35:07 UTC** (signed by DigiCert, serial `0x091A3C3AEA101D4051A999673BCAC34D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 04:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `d4_checkerboard_grids_projected_gram_v1.pdf` | 1,903,807 | `4a73ff8ecca8bd1684c7b5df12b71cf5e47c44ab52669669aba5bb966c4f6c27` |
| `d4_checkerboard_grids_projected_gram_v1.tex` | 947,480 | `4ad28fc7e2d40530f937c3d60ff434e12f194ce2dce59d6c4d773307b5284052` |
| `d4_checkerboard_grids_projected_gram_v1_source.zip` | 310,506 | `5b923d932793b5afeb079cea8b1660e97800d60163341b4fdaf7976140a91ad0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e9e24b3aceb3937b8dcb1d5f12a3d184a7b0aff01b1ff2c005f8f431c6e16d92`) at **`2026-12-30 04:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `d4_checkerboard_grids_projected_gram_v1.pdf.tsr` certifies `d4_checkerboard_grids_projected_gram_v1.pdf` (SHA-256 `4a73ff8ecca8bd1684c7b5df12b71cf5e47c44ab52669669aba5bb966c4f6c27`) at **`2026-12-30 04:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e9e24b3aceb3937b8dcb1d5f12a3d184a7b0aff01b1ff2c005f8f431c6e16d92`) — **Pending Bitcoin confirmation — submitted 2026-12-30 04:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `d4_checkerboard_grids_projected_gram_v1.pdf.ots` certifies `d4_checkerboard_grids_projected_gram_v1.pdf` (SHA-256 `4a73ff8ecca8bd1684c7b5df12b71cf5e47c44ab52669669aba5bb966c4f6c27`) — **Pending Bitcoin confirmation — submitted 2026-12-30 04:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25775952
- **GitHub:** https://github.com/david44hello/paper_d4_checkerboard_grids_projected_gram/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25775952`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_d4_checkerboard_grids_projected_gram/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_d4_checkerboard_grids_projected_gram`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `d4_checkerboard_grids_projected_gram_v1.pdf` and `d4_checkerboard_grids_projected_gram_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
