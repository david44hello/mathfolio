# Cryptographic Timestamp Proof — paper_gas_column_gravity_isothermal (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_gas_column_gravity_isothermal (v1)`
- **Proof Package Generated:** `2026-12-30 15:25:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `de6980dddba05461f7c65524a92acbb0e2c5402c0bee966d07be6f3bd30b1318`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 15:25:07 UTC** (signed by DigiCert, serial `0xE840F87F8AA3EDA973B7C764F3A9A1EB`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 15:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `gas_column_gravity_isothermal_v1.pdf` | 632,424 | `c5e0bfd2fe92b16986bcbfe4765fb40d205819c7636244fa58438f18f7fbd30e` |
| `gas_column_gravity_isothermal_v1.tex` | 117,346 | `dd0d840d88d276f7a17d8b6844cfb11f4bf533144ac080fa01839c41167ee6e9` |
| `gas_column_gravity_isothermal_v1_source.zip` | 37,191 | `543bbd52fd5198dea8a017b7113e7663784870544904e3aed3e4df013daa4612` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `de6980dddba05461f7c65524a92acbb0e2c5402c0bee966d07be6f3bd30b1318`) at **`2026-12-30 15:25:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `gas_column_gravity_isothermal_v1.pdf.tsr` certifies `gas_column_gravity_isothermal_v1.pdf` (SHA-256 `c5e0bfd2fe92b16986bcbfe4765fb40d205819c7636244fa58438f18f7fbd30e`) at **`2026-12-30 15:25:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `de6980dddba05461f7c65524a92acbb0e2c5402c0bee966d07be6f3bd30b1318`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `gas_column_gravity_isothermal_v1.pdf.ots` certifies `gas_column_gravity_isothermal_v1.pdf` (SHA-256 `c5e0bfd2fe92b16986bcbfe4765fb40d205819c7636244fa58438f18f7fbd30e`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25797132
- **GitHub:** https://github.com/david44hello/paper_gas_column_gravity_isothermal/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25797132`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_gas_column_gravity_isothermal/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_gas_column_gravity_isothermal`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_gas_column_gravity_isothermal (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `gas_column_gravity_isothermal_v1.pdf` and `gas_column_gravity_isothermal_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
