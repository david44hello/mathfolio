# Cryptographic Timestamp Proof — paper_hard_sphere_gas_between_walls (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_sphere_gas_between_walls (v1)`
- **Proof Package Generated:** `2026-12-30 06:32:11 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `335530c61143b638c2e2aa23fd0ea382e8734c225711a7424139e1f44b6929d9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 06:32:05 UTC** (signed by DigiCert, serial `0x8EC452FD0A7E7ACE6C8AC5F34C06535B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 06:32 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hard_sphere_gas_between_walls_v1.pdf` | 1,268,043 | `021677adc37bd93f15e888d85e99db37938e5e20b80d0d3183275d76cde29836` |
| `hard_sphere_gas_between_walls_v1.tex` | 456,532 | `9001ca97418c7ad260b75d39247297dc243fb1b021a1149c23e57e126d036d70` |
| `hard_sphere_gas_between_walls_v1_source.zip` | 138,382 | `06e43f437167ada10bc2d4092b1924a121c29f730e0f666a0b266fed84659a58` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `335530c61143b638c2e2aa23fd0ea382e8734c225711a7424139e1f44b6929d9`) at **`2026-12-30 06:32:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hard_sphere_gas_between_walls_v1.pdf.tsr` certifies `hard_sphere_gas_between_walls_v1.pdf` (SHA-256 `021677adc37bd93f15e888d85e99db37938e5e20b80d0d3183275d76cde29836`) at **`2026-12-30 06:32:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `335530c61143b638c2e2aa23fd0ea382e8734c225711a7424139e1f44b6929d9`) — **Pending Bitcoin confirmation — submitted 2026-12-30 06:32 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hard_sphere_gas_between_walls_v1.pdf.ots` certifies `hard_sphere_gas_between_walls_v1.pdf` (SHA-256 `021677adc37bd93f15e888d85e99db37938e5e20b80d0d3183275d76cde29836`) — **Pending Bitcoin confirmation — submitted 2026-12-30 06:32 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25780638
- **GitHub:** https://github.com/david44hello/paper_hard_sphere_gas_between_walls/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25780638`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_sphere_gas_between_walls/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_sphere_gas_between_walls`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_sphere_gas_between_walls (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hard_sphere_gas_between_walls_v1.pdf` and `hard_sphere_gas_between_walls_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
