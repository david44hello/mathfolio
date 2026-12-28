# Cryptographic Timestamp Proof — paper_five-spherical-zones (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_five-spherical-zones (v3)`
- **Proof Package Generated:** `2026-12-28 02:35:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c580c6bac260b4c43551ff7ec6e4999792e0dc3249733c241a0e1a3cceb35919`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 02:35:24 UTC** (signed by DigiCert, serial `0x1629E132D7115A18C65A6343D2857D5C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 02:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `Goel_Five_Spherical_Zones_v3.pdf` | 595,527 | `652bb478b66da6c4a5d42c26b1d6d761fb340230073d623122848f221e30ae78` |
| `Goel_Five_Spherical_Zones_v3.tex` | 98,844 | `d1c5b83c3d1edd3406ac2bfe54b4cfb40e78dc53dffe09799b0a823b484dcfd9` |
| `Goel_Five_Spherical_Zones_v3_source.zip` | 36,306 | `318e5ff042fe224d84ee1be888d69030354d58d38e02341b75ca939a34e96d26` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c580c6bac260b4c43551ff7ec6e4999792e0dc3249733c241a0e1a3cceb35919`) at **`2026-12-28 02:35:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `Goel_Five_Spherical_Zones_v3.pdf.tsr` certifies `Goel_Five_Spherical_Zones_v3.pdf` (SHA-256 `652bb478b66da6c4a5d42c26b1d6d761fb340230073d623122848f221e30ae78`) at **`2026-12-28 02:35:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c580c6bac260b4c43551ff7ec6e4999792e0dc3249733c241a0e1a3cceb35919`) — **Pending Bitcoin confirmation — submitted 2026-12-28 02:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `Goel_Five_Spherical_Zones_v3.pdf.ots` certifies `Goel_Five_Spherical_Zones_v3.pdf` (SHA-256 `652bb478b66da6c4a5d42c26b1d6d761fb340230073d623122848f221e30ae78`) — **Pending Bitcoin confirmation — submitted 2026-12-28 02:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25702821
- **GitHub:** https://github.com/david44hello/paper_five-spherical-zones/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25702821`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_five-spherical-zones/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_five-spherical-zones`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_five-spherical-zones (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `Goel_Five_Spherical_Zones_v3.pdf` and `Goel_Five_Spherical_Zones_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
