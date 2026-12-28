# Cryptographic Timestamp Proof — paper_liquid_metal_flows_in_magnetic_fields (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_liquid_metal_flows_in_magnetic_fields (v1)`
- **Proof Package Generated:** `2026-12-28 00:55:46 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3f6cd51e7264666f3ebbfde13c602096792e3b7de7099209bf1d959d3cbf5a68`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 00:55:40 UTC** (signed by DigiCert, serial `0x2A0AC8549351698EA7A920F8D2502DEE`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 00:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `liquid_metal_flows_in_magnetic_fields_v1.pdf` | 1,139,103 | `2ded9ee1844aeb65a855c17fb455d866745824a2d21b1be8e6fe20f9710570b1` |
| `liquid_metal_flows_in_magnetic_fields_v1.tex` | 251,813 | `5cc1b68c737338b55a3c278e153eb4d824a70bcf5e7b868944571d4d7a9e44be` |
| `liquid_metal_flows_in_magnetic_fields_v1_source.zip` | 260,341 | `e6d625486e6d0175029bbb12ee62a63b847347908303695566c2a399bf159ef0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3f6cd51e7264666f3ebbfde13c602096792e3b7de7099209bf1d959d3cbf5a68`) at **`2026-12-28 00:55:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `liquid_metal_flows_in_magnetic_fields_v1.pdf.tsr` certifies `liquid_metal_flows_in_magnetic_fields_v1.pdf` (SHA-256 `2ded9ee1844aeb65a855c17fb455d866745824a2d21b1be8e6fe20f9710570b1`) at **`2026-12-28 00:55:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3f6cd51e7264666f3ebbfde13c602096792e3b7de7099209bf1d959d3cbf5a68`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `liquid_metal_flows_in_magnetic_fields_v1.pdf.ots` certifies `liquid_metal_flows_in_magnetic_fields_v1.pdf` (SHA-256 `2ded9ee1844aeb65a855c17fb455d866745824a2d21b1be8e6fe20f9710570b1`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25701223
- **GitHub:** https://github.com/david44hello/paper_liquid_metal_flows_in_magnetic_fields/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25701223`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_liquid_metal_flows_in_magnetic_fields/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_liquid_metal_flows_in_magnetic_fields`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_liquid_metal_flows_in_magnetic_fields (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `liquid_metal_flows_in_magnetic_fields_v1.pdf` and `liquid_metal_flows_in_magnetic_fields_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
