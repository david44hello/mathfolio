# Cryptographic Timestamp Proof — paper_silo_floor_load (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_silo_floor_load (v1)`
- **Proof Package Generated:** `2026-12-26 04:20:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `67bf5aaacdf921cf6648af645de8c8105ba497f136aff4f53904180bb7c40e7e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 04:20:23 UTC** (signed by DigiCert, serial `0xA127A1E60484BD428F14ACAA562E10FF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 04:20 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `silo_floor_load_v1.pdf` | 858,504 | `cb22fad2b64943be4275a00edd66aafccb32865d46e0ba98e5edd4ccba46ca45` |
| `silo_floor_load_v1.tex` | 143,882 | `91f9e659b2d0506f39ec28ff6b068612bb84b911702c93889b5feee642411a85` |
| `silo_floor_load_v1_source.zip` | 195,343 | `de6704532fc1d29471c86accdee5f6c96b368b115f6a3739905640aaabd17ce8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `67bf5aaacdf921cf6648af645de8c8105ba497f136aff4f53904180bb7c40e7e`) at **`2026-12-26 04:20:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `silo_floor_load_v1.pdf.tsr` certifies `silo_floor_load_v1.pdf` (SHA-256 `cb22fad2b64943be4275a00edd66aafccb32865d46e0ba98e5edd4ccba46ca45`) at **`2026-12-26 04:20:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `67bf5aaacdf921cf6648af645de8c8105ba497f136aff4f53904180bb7c40e7e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 04:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `silo_floor_load_v1.pdf.ots` certifies `silo_floor_load_v1.pdf` (SHA-256 `cb22fad2b64943be4275a00edd66aafccb32865d46e0ba98e5edd4ccba46ca45`) — **Pending Bitcoin confirmation — submitted 2026-12-26 04:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25646481
- **GitHub:** https://github.com/david44hello/paper_silo_floor_load/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25646481`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_silo_floor_load/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_silo_floor_load`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_silo_floor_load (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `silo_floor_load_v1.pdf` and `silo_floor_load_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
