# Cryptographic Timestamp Proof — paper_simultaneous_illumination_parallel_planes (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_simultaneous_illumination_parallel_planes (v3)`
- **Proof Package Generated:** `2026-12-31 04:00:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `66ea7deee7e1187f4d35fc3a7cdd242dcc71cd2ab7c7181e20dae89d290e8868`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:00:08 UTC** (signed by DigiCert, serial `0x951EF2B945027B8199B1D23F09E853D1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `simultaneous_illumination_parallel_planes_v3.pdf` | 1,697,840 | `69373b5dddf362ec921043531f9c0045342801381ff629d3328617f9c3ec6a15` |
| `simultaneous_illumination_parallel_planes_v3.tex` | 714,367 | `16e8097b3349c822bfafaa3eeaacc1f1c5445cd98c1653f86e919151d061cb73` |
| `simultaneous_illumination_parallel_planes_v3_source.zip` | 223,695 | `e952afc321c0f43c0fd10691de27bd8e6a0cf92a913571354eab19285f28db4d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `66ea7deee7e1187f4d35fc3a7cdd242dcc71cd2ab7c7181e20dae89d290e8868`) at **`2026-12-31 04:00:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `simultaneous_illumination_parallel_planes_v3.pdf.tsr` certifies `simultaneous_illumination_parallel_planes_v3.pdf` (SHA-256 `69373b5dddf362ec921043531f9c0045342801381ff629d3328617f9c3ec6a15`) at **`2026-12-31 04:00:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `66ea7deee7e1187f4d35fc3a7cdd242dcc71cd2ab7c7181e20dae89d290e8868`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `simultaneous_illumination_parallel_planes_v3.pdf.ots` certifies `simultaneous_illumination_parallel_planes_v3.pdf` (SHA-256 `69373b5dddf362ec921043531f9c0045342801381ff629d3328617f9c3ec6a15`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25820833
- **GitHub:** https://github.com/david44hello/paper_simultaneous_illumination_parallel_planes/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25820833`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_simultaneous_illumination_parallel_planes/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_simultaneous_illumination_parallel_planes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_simultaneous_illumination_parallel_planes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `simultaneous_illumination_parallel_planes_v3.pdf` and `simultaneous_illumination_parallel_planes_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
