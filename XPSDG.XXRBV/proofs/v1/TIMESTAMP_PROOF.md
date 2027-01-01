# Cryptographic Timestamp Proof — paper_modular_martingale_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_modular_martingale_peeling (v1)`
- **Proof Package Generated:** `2027-01-01 13:40:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8f447b093dbdaf89fb5a3292f530940484ed4dff6cd5157c65d844bf4412ea9d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 13:40:07 UTC** (signed by DigiCert, serial `0x41B30C699BDCD2B6AFAA18C1AC6E352A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 13:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `modular_martingale_peeling_v1.pdf` | 694,984 | `8f765ee1d58ba07f4d08b1b01a46f11fbd732fd623ebff977bcfb5dcd8292035` |
| `modular_martingale_peeling_v1.tex` | 125,854 | `7fe0f0f0b9086d37a579a848a547e542be574f5b37e5c070298e372331159b63` |
| `modular_martingale_peeling_v1_source.zip` | 36,186 | `12432203011a09202d173ea1bbffd26a18263d5f884fcc77b545028d13d62bcf` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8f447b093dbdaf89fb5a3292f530940484ed4dff6cd5157c65d844bf4412ea9d`) at **`2027-01-01 13:40:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `modular_martingale_peeling_v1.pdf.tsr` certifies `modular_martingale_peeling_v1.pdf` (SHA-256 `8f765ee1d58ba07f4d08b1b01a46f11fbd732fd623ebff977bcfb5dcd8292035`) at **`2027-01-01 13:40:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8f447b093dbdaf89fb5a3292f530940484ed4dff6cd5157c65d844bf4412ea9d`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `modular_martingale_peeling_v1.pdf.ots` certifies `modular_martingale_peeling_v1.pdf` (SHA-256 `8f765ee1d58ba07f4d08b1b01a46f11fbd732fd623ebff977bcfb5dcd8292035`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25867500
- **GitHub:** https://github.com/david44hello/paper_modular_martingale_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25867500`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_modular_martingale_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_modular_martingale_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_modular_martingale_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `modular_martingale_peeling_v1.pdf` and `modular_martingale_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
