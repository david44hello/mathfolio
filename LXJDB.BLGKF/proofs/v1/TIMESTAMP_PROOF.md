# Cryptographic Timestamp Proof — paper_commuting_return_times (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_commuting_return_times (v1)`
- **Proof Package Generated:** `2026-12-30 22:45:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `382a6da79304a7e4008185c6d0ffed11280cd19e50ec71a5f5f5a3b567a188b2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 22:45:07 UTC** (signed by DigiCert, serial `0x4FEFF2441C3FE1D5C04C7F37BDB5F002`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 22:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `commuting_return_times_v1.pdf` | 738,132 | `aa188fa239b643c4f0110b5c106813f784e88aa75e01ff111131ead1448348d6` |
| `commuting_return_times_v1.tex` | 195,025 | `e25f8f11d5360b8b92f58b1a4b0f2d849687560041e7ad3fc2e8cebe649f9c77` |
| `commuting_return_times_v1_source.zip` | 63,942 | `9cdce806a82c87614c3cbcf5106533538391e8d13cd5e9d263c9e76337f43bfa` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `382a6da79304a7e4008185c6d0ffed11280cd19e50ec71a5f5f5a3b567a188b2`) at **`2026-12-30 22:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `commuting_return_times_v1.pdf.tsr` certifies `commuting_return_times_v1.pdf` (SHA-256 `aa188fa239b643c4f0110b5c106813f784e88aa75e01ff111131ead1448348d6`) at **`2026-12-30 22:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `382a6da79304a7e4008185c6d0ffed11280cd19e50ec71a5f5f5a3b567a188b2`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `commuting_return_times_v1.pdf.ots` certifies `commuting_return_times_v1.pdf` (SHA-256 `aa188fa239b643c4f0110b5c106813f784e88aa75e01ff111131ead1448348d6`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811032
- **GitHub:** https://github.com/david44hello/paper_commuting_return_times/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811032`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_commuting_return_times/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_commuting_return_times`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `commuting_return_times_v1.pdf` and `commuting_return_times_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
