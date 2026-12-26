# Cryptographic Timestamp Proof — paper_universal_kinetic_transport_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_universal_kinetic_transport_laws (v1)`
- **Proof Package Generated:** `2026-12-26 01:02:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a07c795d3147c25fda4f852f3156e0cc2166c1e20894fbfa31d756d0cb947649`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 01:02:23 UTC** (signed by DigiCert, serial `0x4C3855D923219038F64C098BB708C0C9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 01:02 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `universal_kinetic_transport_laws.pdf` | 825,180 | `f7f23c6467c2c4fb8efd562a8fe289f54904a7637ad5ad1d3b6fa0d83626a2c9` |
| `universal_kinetic_transport_laws.tex` | 143,405 | `8de65aaccbef900690d108d3a6d50ae9b6bab8883f4c3b448a83c73e647d6de6` |
| `universal_kinetic_transport_laws_source.zip` | 173,706 | `64a3afb2d5ea16fe129a4a9ac4fc2975b1e1f1f23d821526cf19279f373c1ba6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a07c795d3147c25fda4f852f3156e0cc2166c1e20894fbfa31d756d0cb947649`) at **`2026-12-26 01:02:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `universal_kinetic_transport_laws.pdf.tsr` certifies `universal_kinetic_transport_laws.pdf` (SHA-256 `f7f23c6467c2c4fb8efd562a8fe289f54904a7637ad5ad1d3b6fa0d83626a2c9`) at **`2026-12-26 01:02:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a07c795d3147c25fda4f852f3156e0cc2166c1e20894fbfa31d756d0cb947649`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:02 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `universal_kinetic_transport_laws.pdf.ots` certifies `universal_kinetic_transport_laws.pdf` (SHA-256 `f7f23c6467c2c4fb8efd562a8fe289f54904a7637ad5ad1d3b6fa0d83626a2c9`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:02 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25643874
- **GitHub:** https://github.com/david44hello/paper_universal_kinetic_transport_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25643874`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_universal_kinetic_transport_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_universal_kinetic_transport_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_universal_kinetic_transport_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `universal_kinetic_transport_laws.pdf` and `universal_kinetic_transport_laws.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
