# Cryptographic Timestamp Proof — paper_moving_polynomial_phases_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_moving_polynomial_phases_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-30 04:05:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ff5d34871e7b76ad53f891b559a321788ee83f844463aea70e86c14778e98fe1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 04:05:08 UTC** (signed by DigiCert, serial `0x7BA4E34B5CE25F82D9DDD18646B9F83A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 04:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `moving_polynomial_phases_ergodic_averages_v1.pdf` | 1,955,051 | `f7f3c044924b34b4eef739e06a12417bdcb006321e74a23469c0697afd4b6a54` |
| `moving_polynomial_phases_ergodic_averages_v1.tex` | 1,000,595 | `f265acb54fa8a5ddb1180a03e4f7fc6fc046bc34f549b9bdbf6512a739ce3da4` |
| `moving_polynomial_phases_ergodic_averages_v1_source.zip` | 332,004 | `d41170beea6d195e2bbe4a618d2ac8362e9f62e704250f52ed128deb148f0c38` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ff5d34871e7b76ad53f891b559a321788ee83f844463aea70e86c14778e98fe1`) at **`2026-12-30 04:05:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `moving_polynomial_phases_ergodic_averages_v1.pdf.tsr` certifies `moving_polynomial_phases_ergodic_averages_v1.pdf` (SHA-256 `f7f3c044924b34b4eef739e06a12417bdcb006321e74a23469c0697afd4b6a54`) at **`2026-12-30 04:05:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ff5d34871e7b76ad53f891b559a321788ee83f844463aea70e86c14778e98fe1`) — **Pending Bitcoin confirmation — submitted 2026-12-30 04:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `moving_polynomial_phases_ergodic_averages_v1.pdf.ots` certifies `moving_polynomial_phases_ergodic_averages_v1.pdf` (SHA-256 `f7f3c044924b34b4eef739e06a12417bdcb006321e74a23469c0697afd4b6a54`) — **Pending Bitcoin confirmation — submitted 2026-12-30 04:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25775735
- **GitHub:** https://github.com/david44hello/paper_moving_polynomial_phases_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25775735`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_moving_polynomial_phases_ergodic_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_moving_polynomial_phases_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_moving_polynomial_phases_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `moving_polynomial_phases_ergodic_averages_v1.pdf` and `moving_polynomial_phases_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
