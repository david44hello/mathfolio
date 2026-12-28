# Cryptographic Timestamp Proof — paper_electrostatic_pull_in_bounds (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_electrostatic_pull_in_bounds (v2)`
- **Proof Package Generated:** `2026-12-28 13:25:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cf21e3b95b15c34ad8955f780d37513d9dda4e23594473a9303950e8a676d9be`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 13:25:09 UTC** (signed by DigiCert, serial `0xA646B889CAF199E126391AD96E3DF40B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 13:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `electrostatic_pull_in_bounds_v2.pdf` | 1,168,082 | `4a892b82f3f7f70fd800a1d38ee4308314c0f4f34f1c3f8a093953a9da18ad55` |
| `electrostatic_pull_in_bounds_v2.tex` | 239,126 | `14cadd8b1c3991d25c7cc71425576c43e7e79f5eb24477f635198de275775be7` |
| `electrostatic_pull_in_bounds_v2_source.zip` | 236,646 | `ec53d3c6ebfadff4d71f230bd5c8078d67ac6c14aa229222c778114d8c41f0ea` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cf21e3b95b15c34ad8955f780d37513d9dda4e23594473a9303950e8a676d9be`) at **`2026-12-28 13:25:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `electrostatic_pull_in_bounds_v2.pdf.tsr` certifies `electrostatic_pull_in_bounds_v2.pdf` (SHA-256 `4a892b82f3f7f70fd800a1d38ee4308314c0f4f34f1c3f8a093953a9da18ad55`) at **`2026-12-28 13:25:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cf21e3b95b15c34ad8955f780d37513d9dda4e23594473a9303950e8a676d9be`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `electrostatic_pull_in_bounds_v2.pdf.ots` certifies `electrostatic_pull_in_bounds_v2.pdf` (SHA-256 `4a892b82f3f7f70fd800a1d38ee4308314c0f4f34f1c3f8a093953a9da18ad55`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_electrostatic_pull_in_bounds/tree/v2
- **Wayback Machine** (`https://github.com/david44hello/paper_electrostatic_pull_in_bounds/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_electrostatic_pull_in_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_electrostatic_pull_in_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `electrostatic_pull_in_bounds_v2.pdf` and `electrostatic_pull_in_bounds_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
