# Cryptographic Timestamp Proof — paper_planetary_induction_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_planetary_induction_bounds (v1)`
- **Proof Package Generated:** `2026-12-30 02:55:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `25e0a720484f935c6499c5e1889c645871ef1e169f3a8232b182007e14eee191`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 02:55:07 UTC** (signed by DigiCert, serial `0x8273409B53A49F6F0DE7383B49444C86`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 02:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `planetary_induction_bounds_v1.pdf` | 1,005,222 | `492048f23f716a0b9b83590d3f9850d6ae3eb8cfae640e88d9e7155807424f7c` |
| `planetary_induction_bounds_v1.tex` | 266,080 | `fd77e2f1419bdc22d3862fc1d81708bf9107ee9188d18a02af2389ffc7a7a4d7` |
| `planetary_induction_bounds_v1_source.zip` | 208,288 | `e4df45d9bd10f3d3068c36a45c33cce5989c8696b3c905fb4b35cc646b207bdd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `25e0a720484f935c6499c5e1889c645871ef1e169f3a8232b182007e14eee191`) at **`2026-12-30 02:55:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `planetary_induction_bounds_v1.pdf.tsr` certifies `planetary_induction_bounds_v1.pdf` (SHA-256 `492048f23f716a0b9b83590d3f9850d6ae3eb8cfae640e88d9e7155807424f7c`) at **`2026-12-30 02:55:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `25e0a720484f935c6499c5e1889c645871ef1e169f3a8232b182007e14eee191`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `planetary_induction_bounds_v1.pdf.ots` certifies `planetary_induction_bounds_v1.pdf` (SHA-256 `492048f23f716a0b9b83590d3f9850d6ae3eb8cfae640e88d9e7155807424f7c`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25774885
- **GitHub:** https://github.com/david44hello/paper_planetary_induction_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25774885`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_planetary_induction_bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_planetary_induction_bounds`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `planetary_induction_bounds_v1.pdf` and `planetary_induction_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
