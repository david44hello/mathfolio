# Cryptographic Timestamp Proof — paper_carlsson_rank_conjecture_nonlinear_towers (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_conjecture_nonlinear_towers (v1)`
- **Proof Package Generated:** `2027-01-01 13:45:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d57599da665be7f4d137ee7fab904fde8058871c47efa81d26b7abc2dc9301c2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 13:45:07 UTC** (signed by DigiCert, serial `0x546A4FE73E3CE1027E6C41B03FF69534`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 13:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_nonlinear_towers_v1.pdf` | 659,739 | `7833d12584341031d2f150634b18899564fa024e82b8df7dc3b133948cfaf93e` |
| `carlsson_nonlinear_towers_v1.tex` | 104,584 | `12cd0fbb1a4583b3b232951cd6f02f4c3490d6fa6589c21ec8f1099ad06af18a` |
| `carlsson_nonlinear_towers_v1_source.zip` | 29,713 | `1418a139d0e8151bf3114f89e1689d2a4cedb3cffab4b542ccce1240581390e3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d57599da665be7f4d137ee7fab904fde8058871c47efa81d26b7abc2dc9301c2`) at **`2027-01-01 13:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_nonlinear_towers_v1.pdf.tsr` certifies `carlsson_nonlinear_towers_v1.pdf` (SHA-256 `7833d12584341031d2f150634b18899564fa024e82b8df7dc3b133948cfaf93e`) at **`2027-01-01 13:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d57599da665be7f4d137ee7fab904fde8058871c47efa81d26b7abc2dc9301c2`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_nonlinear_towers_v1.pdf.ots` certifies `carlsson_nonlinear_towers_v1.pdf` (SHA-256 `7833d12584341031d2f150634b18899564fa024e82b8df7dc3b133948cfaf93e`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25867539
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_conjecture_nonlinear_towers/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25867539`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_nonlinear_towers/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_nonlinear_towers`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_conjecture_nonlinear_towers (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_nonlinear_towers_v1.pdf` and `carlsson_nonlinear_towers_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
