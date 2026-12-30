# Cryptographic Timestamp Proof — paper_marked_length_local_recovery (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_marked_length_local_recovery (v1)`
- **Proof Package Generated:** `2026-12-30 23:05:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3d5c31705d2ebf616a2bebfc224451535111cb01b29fe3202d9675a2c61ed832`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 23:05:06 UTC** (signed by DigiCert, serial `0x460E41A4C91A899D8F197FC0D8BBE233`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 23:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `marked_length_local_recovery_v1.pdf` | 927,900 | `02bf98498f1c8761f94ca7e9129f78239d63a788e8e2101ee9f145ca36695a56` |
| `marked_length_local_recovery_v1.tex` | 344,736 | `749435458dc680510d37f06e4796beac8cf4e83ac623e923440381cc7d030306` |
| `marked_length_local_recovery_v1_source.zip` | 114,370 | `47e08741212fb70f58b1f2c520afffe657aa2bf939bb44f56f8127547b76eb01` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3d5c31705d2ebf616a2bebfc224451535111cb01b29fe3202d9675a2c61ed832`) at **`2026-12-30 23:05:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `marked_length_local_recovery_v1.pdf.tsr` certifies `marked_length_local_recovery_v1.pdf` (SHA-256 `02bf98498f1c8761f94ca7e9129f78239d63a788e8e2101ee9f145ca36695a56`) at **`2026-12-30 23:05:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3d5c31705d2ebf616a2bebfc224451535111cb01b29fe3202d9675a2c61ed832`) — **Pending Bitcoin confirmation — submitted 2026-12-30 23:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `marked_length_local_recovery_v1.pdf.ots` certifies `marked_length_local_recovery_v1.pdf` (SHA-256 `02bf98498f1c8761f94ca7e9129f78239d63a788e8e2101ee9f145ca36695a56`) — **Pending Bitcoin confirmation — submitted 2026-12-30 23:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811093
- **GitHub:** https://github.com/david44hello/paper_marked_length_local_recovery/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811093`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_marked_length_local_recovery/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_marked_length_local_recovery`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `marked_length_local_recovery_v1.pdf` and `marked_length_local_recovery_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
