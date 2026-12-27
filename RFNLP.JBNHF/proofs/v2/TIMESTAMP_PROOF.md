# Cryptographic Timestamp Proof — paper_slab_transmission_singular_values (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_slab_transmission_singular_values (v2)`
- **Proof Package Generated:** `2026-12-27 12:55:43 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `49c9b228b743046dc0b4b012cc1d2ca3d09755fad35e7117358417e63e65d965`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 12:55:37 UTC** (signed by DigiCert, serial `0x673674ABAAFE99E78BB15C81F5FA86D0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 12:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `slab_transmission_singular_values_v2.pdf` | 491,670 | `b26a36f0f769326f8eb0e1a71217b6f9840319f4d788d51f7db43f480be2e497` |
| `slab_transmission_singular_values_v2.tex` | 78,443 | `9c3c921a2ceea173940ef0528620269df57ae2fe9c83f7fbf190ddf9e93107fa` |
| `slab_transmission_singular_values_v2_source.zip` | 28,039 | `970a0e0a0cb759504cde3f2249f8e3c8b9cf67fec37fc0aafb23904f73401831` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `49c9b228b743046dc0b4b012cc1d2ca3d09755fad35e7117358417e63e65d965`) at **`2026-12-27 12:55:37 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `slab_transmission_singular_values_v2.pdf.tsr` certifies `slab_transmission_singular_values_v2.pdf` (SHA-256 `b26a36f0f769326f8eb0e1a71217b6f9840319f4d788d51f7db43f480be2e497`) at **`2026-12-27 12:55:37 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `49c9b228b743046dc0b4b012cc1d2ca3d09755fad35e7117358417e63e65d965`) — **Pending Bitcoin confirmation — submitted 2026-12-27 12:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `slab_transmission_singular_values_v2.pdf.ots` certifies `slab_transmission_singular_values_v2.pdf` (SHA-256 `b26a36f0f769326f8eb0e1a71217b6f9840319f4d788d51f7db43f480be2e497`) — **Pending Bitcoin confirmation — submitted 2026-12-27 12:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25686319
- **GitHub:** https://github.com/david44hello/paper_slab_transmission_singular_values/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25686319`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_slab_transmission_singular_values/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_slab_transmission_singular_values`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_slab_transmission_singular_values (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `slab_transmission_singular_values_v2.pdf` and `slab_transmission_singular_values_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
