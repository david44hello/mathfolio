# Cryptographic Timestamp Proof — paper_d4_first_shell_fourier_rigidity (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_d4_first_shell_fourier_rigidity (v1)`
- **Proof Package Generated:** `2026-12-30 01:58:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3daebfe28d2ef00c1f4b4a746dd8f5b51f95142b19c928132c9012c8adf82e38`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 01:58:07 UTC** (signed by DigiCert, serial `0x438560EFBBF9AEDDEA2D12822C58FA6D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 01:58 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `d4_first_shell_fourier_rigidity_v1.pdf` | 2,239,436 | `dfa23fc270dd92ae0d104889dde20e72e7e9ed4afcb3b7b596707adbb5ca88fa` |
| `d4_first_shell_fourier_rigidity_v1.tex` | 1,177,317 | `092fffdf58191185900afbe984264e4a7beff8b04e1fb8fe5728f1ba0d5bb9aa` |
| `d4_first_shell_fourier_rigidity_v1_source.zip` | 387,833 | `e95add4fa6992f27ab9c9b03df631c56a31787349e7ff931b3b5435fc0edcc37` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3daebfe28d2ef00c1f4b4a746dd8f5b51f95142b19c928132c9012c8adf82e38`) at **`2026-12-30 01:58:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `d4_first_shell_fourier_rigidity_v1.pdf.tsr` certifies `d4_first_shell_fourier_rigidity_v1.pdf` (SHA-256 `dfa23fc270dd92ae0d104889dde20e72e7e9ed4afcb3b7b596707adbb5ca88fa`) at **`2026-12-30 01:58:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3daebfe28d2ef00c1f4b4a746dd8f5b51f95142b19c928132c9012c8adf82e38`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `d4_first_shell_fourier_rigidity_v1.pdf.ots` certifies `d4_first_shell_fourier_rigidity_v1.pdf` (SHA-256 `dfa23fc270dd92ae0d104889dde20e72e7e9ed4afcb3b7b596707adbb5ca88fa`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771960
- **GitHub:** https://github.com/david44hello/paper_d4_first_shell_fourier_rigidity/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771960`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_d4_first_shell_fourier_rigidity/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_d4_first_shell_fourier_rigidity`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `d4_first_shell_fourier_rigidity_v1.pdf` and `d4_first_shell_fourier_rigidity_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
