# Cryptographic Timestamp Proof — paper_hard_sphere_gas_follows_euler (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_sphere_gas_follows_euler (v3)`
- **Proof Package Generated:** `2027-01-01 20:20:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d259898552777c5d3d4b98f83a8a662f8905ea7c87b6b18f9c960bf3cb0f2def`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 20:20:09 UTC** (signed by DigiCert, serial `0xD6B1CA842C92AF30B4F49177036EF3CA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 20:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hard_sphere_gas_follows_euler_v3.pdf` | 1,814,925 | `f4e719adad31d7fff72d6172a80b7d6e313b8799a934b6dca99d199ec4fc8665` |
| `hard_sphere_gas_follows_euler_v3.tex` | 393,344 | `483bd9453cd6b553cc38d31ea39cba25fe35d27041cec3ecf1bdae0fce6f8c5f` |
| `hard_sphere_gas_follows_euler_v3_source.zip` | 2,105,049 | `f5e11eade5eac5434a5695cf1561f566bb3841f0feef3eda2d284af863186fba` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d259898552777c5d3d4b98f83a8a662f8905ea7c87b6b18f9c960bf3cb0f2def`) at **`2027-01-01 20:20:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hard_sphere_gas_follows_euler_v3.pdf.tsr` certifies `hard_sphere_gas_follows_euler_v3.pdf` (SHA-256 `f4e719adad31d7fff72d6172a80b7d6e313b8799a934b6dca99d199ec4fc8665`) at **`2027-01-01 20:20:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d259898552777c5d3d4b98f83a8a662f8905ea7c87b6b18f9c960bf3cb0f2def`) — **Pending Bitcoin confirmation — submitted 2027-01-01 20:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hard_sphere_gas_follows_euler_v3.pdf.ots` certifies `hard_sphere_gas_follows_euler_v3.pdf` (SHA-256 `f4e719adad31d7fff72d6172a80b7d6e313b8799a934b6dca99d199ec4fc8665`) — **Pending Bitcoin confirmation — submitted 2027-01-01 20:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_hard_sphere_gas_follows_euler/tree/v3
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_sphere_gas_follows_euler/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_sphere_gas_follows_euler`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_sphere_gas_follows_euler (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hard_sphere_gas_follows_euler_v3.pdf` and `hard_sphere_gas_follows_euler_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
