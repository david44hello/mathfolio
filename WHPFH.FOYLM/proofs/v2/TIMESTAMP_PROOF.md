# Cryptographic Timestamp Proof — paper_fonarev-minimal-lefschetz-grassmannians (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_fonarev-minimal-lefschetz-grassmannians (v2)`
- **Proof Package Generated:** `2026-12-23 16:01:32 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ec1d4756876f8696dbddfbb4fbf676f694a0ec3e620d917ee705e3ade652265d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 16:01:30 UTC** (signed by DigiCert, serial `0x9B6D8C4D666B0B3A353D235F71F7282B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 16:01 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `fonarev_minimal_lefschetz_grassmannians_v2_frozen.pdf` | 548,917 | `447a681a8917fa414a0e6540c4ad52af13b49a23539582e489ab9f93bbee9e55` |
| `fonarev_minimal_lefschetz_grassmannians_v2_source.zip` | 21,226 | `23a128b8ab54ffa60617cb6638f43b79cf64e2cf4ec8dbdad8dde17f8fa31d0d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ec1d4756876f8696dbddfbb4fbf676f694a0ec3e620d917ee705e3ade652265d`) at **`2026-12-23 16:01:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `fonarev_minimal_lefschetz_grassmannians_v2_frozen.pdf.tsr` certifies `fonarev_minimal_lefschetz_grassmannians_v2_frozen.pdf` (SHA-256 `447a681a8917fa414a0e6540c4ad52af13b49a23539582e489ab9f93bbee9e55`) at **`2026-12-23 16:01:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ec1d4756876f8696dbddfbb4fbf676f694a0ec3e620d917ee705e3ade652265d`) — **Pending Bitcoin confirmation — submitted 2026-12-23 16:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `fonarev_minimal_lefschetz_grassmannians_v2_frozen.pdf.ots` certifies `fonarev_minimal_lefschetz_grassmannians_v2_frozen.pdf` (SHA-256 `447a681a8917fa414a0e6540c4ad52af13b49a23539582e489ab9f93bbee9e55`) — **Pending Bitcoin confirmation — submitted 2026-12-23 16:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25571884
- **GitHub:** https://github.com/david44hello/paper_fonarev-minimal-lefschetz-grassmannians/tree/v2
- **Wayback Machine** (`https://zenodo.org/records/25571884`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_fonarev-minimal-lefschetz-grassmannians/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_fonarev-minimal-lefschetz-grassmannians`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `fonarev_minimal_lefschetz_grassmannians_v2_frozen.pdf` and `fonarev_minimal_lefschetz_grassmannians_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
