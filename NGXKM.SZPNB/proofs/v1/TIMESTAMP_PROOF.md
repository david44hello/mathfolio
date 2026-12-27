# Cryptographic Timestamp Proof — paper_transfer_gap_2d_on_models (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_transfer_gap_2d_on_models (v1)`
- **Proof Package Generated:** `2026-12-27 11:30:44 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c6c3113131bfea23ec5198f236e6ccacc287949bee52c1cca98256c21f999eaf`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 11:30:38 UTC** (signed by DigiCert, serial `0x5C43B7350FE760C4630509A67EC8657C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 11:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `transfer_gap_2d_on_models_v1.pdf` | 403,743 | `72f82b3ddcc089ab0cdcbaa7c19b7c85f5c1f6dfc718b7486b824007e17a277f` |
| `transfer_gap_2d_on_models_v1.tex` | 28,627 | `f2ec76b0f215841b3637235a1d77c8b68b3b6a4be5b0ac083e19cff2a8932f41` |
| `transfer_gap_2d_on_models_v1_source.zip` | 10,922 | `ca2f78532ee46004404641729d22dc4feaefc9c9b492799469a7a8178a755f53` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c6c3113131bfea23ec5198f236e6ccacc287949bee52c1cca98256c21f999eaf`) at **`2026-12-27 11:30:38 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `transfer_gap_2d_on_models_v1.pdf.tsr` certifies `transfer_gap_2d_on_models_v1.pdf` (SHA-256 `72f82b3ddcc089ab0cdcbaa7c19b7c85f5c1f6dfc718b7486b824007e17a277f`) at **`2026-12-27 11:30:38 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c6c3113131bfea23ec5198f236e6ccacc287949bee52c1cca98256c21f999eaf`) — **Pending Bitcoin confirmation — submitted 2026-12-27 11:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `transfer_gap_2d_on_models_v1.pdf.ots` certifies `transfer_gap_2d_on_models_v1.pdf` (SHA-256 `72f82b3ddcc089ab0cdcbaa7c19b7c85f5c1f6dfc718b7486b824007e17a277f`) — **Pending Bitcoin confirmation — submitted 2026-12-27 11:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25684615
- **GitHub:** https://github.com/david44hello/paper_transfer_gap_2d_on_models/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25684615`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_transfer_gap_2d_on_models/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_transfer_gap_2d_on_models`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `transfer_gap_2d_on_models_v1.pdf` and `transfer_gap_2d_on_models_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
