# Cryptographic Timestamp Proof — paper_zero_loss_local_smoothing_d3 (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_zero_loss_local_smoothing_d3 (v1)`
- **Proof Package Generated:** `2026-12-26 01:15:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `eef5adfdb22ffb76ea918a87c7019e5129682a5ae1531c68246a5ce9f36fefc2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 01:15:22 UTC** (signed by DigiCert, serial `0xE9A4D130C259099446D9B4CE5086AC91`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 01:15 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `zero_loss_local_smoothing_d3_v1.pdf` | 857,799 | `8894946afeaae376d83c73131fcd06cf8aa2e62254b2f2601dae06c125f46b72` |
| `zero_loss_local_smoothing_d3_v1.tex` | 231,942 | `a41f2833d7b31412de9c119c82697b90f87a7074677d0a373be9e801f15860b3` |
| `zero_loss_local_smoothing_d3_v1_source.zip` | 70,832 | `eb5abe6ebed9e1c7a71bc9f25e7a7f446b3835d9177f63cdf48722aca7788d1f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `eef5adfdb22ffb76ea918a87c7019e5129682a5ae1531c68246a5ce9f36fefc2`) at **`2026-12-26 01:15:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `zero_loss_local_smoothing_d3_v1.pdf.tsr` certifies `zero_loss_local_smoothing_d3_v1.pdf` (SHA-256 `8894946afeaae376d83c73131fcd06cf8aa2e62254b2f2601dae06c125f46b72`) at **`2026-12-26 01:15:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `eef5adfdb22ffb76ea918a87c7019e5129682a5ae1531c68246a5ce9f36fefc2`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `zero_loss_local_smoothing_d3_v1.pdf.ots` certifies `zero_loss_local_smoothing_d3_v1.pdf` (SHA-256 `8894946afeaae376d83c73131fcd06cf8aa2e62254b2f2601dae06c125f46b72`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25643897
- **GitHub:** https://github.com/david44hello/paper_zero_loss_local_smoothing_d3/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25643897`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_zero_loss_local_smoothing_d3/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_zero_loss_local_smoothing_d3`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_zero_loss_local_smoothing_d3 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `zero_loss_local_smoothing_d3_v1.pdf` and `zero_loss_local_smoothing_d3_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
