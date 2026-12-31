# Cryptographic Timestamp Proof — paper_marked_length_spectrum_maps (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_marked_length_spectrum_maps (v1)`
- **Proof Package Generated:** `2026-12-31 00:35:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `126079a8aa931eb627c2d45da2201e65f634943db4a5ebe54d5bee5318662496`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 00:35:06 UTC** (signed by DigiCert, serial `0xA99C9C2362BEF3093D0E330EF16B14BE`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 00:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `marked_length_spectrum_maps_v1.pdf` | 2,226,004 | `c15380a7c351f228aa69dd81aab898a75840efa38df39ef6aaa9054bfc4764c6` |
| `marked_length_spectrum_maps_v1.tex` | 1,043,575 | `7bbe25016a2ceccbd889e63d7dee74bd8a0dc52fd361b5fb23361e7a8e0f64af` |
| `marked_length_spectrum_maps_v1_source.zip` | 345,826 | `e966f352edd558d65f3869112ba7f6ee5a1c6aa965fa99e06497a5f2d8c1847c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `126079a8aa931eb627c2d45da2201e65f634943db4a5ebe54d5bee5318662496`) at **`2026-12-31 00:35:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `marked_length_spectrum_maps_v1.pdf.tsr` certifies `marked_length_spectrum_maps_v1.pdf` (SHA-256 `c15380a7c351f228aa69dd81aab898a75840efa38df39ef6aaa9054bfc4764c6`) at **`2026-12-31 00:35:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `126079a8aa931eb627c2d45da2201e65f634943db4a5ebe54d5bee5318662496`) — **Pending Bitcoin confirmation — submitted 2026-12-31 00:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `marked_length_spectrum_maps_v1.pdf.ots` certifies `marked_length_spectrum_maps_v1.pdf` (SHA-256 `c15380a7c351f228aa69dd81aab898a75840efa38df39ef6aaa9054bfc4764c6`) — **Pending Bitcoin confirmation — submitted 2026-12-31 00:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811602
- **GitHub:** https://github.com/david44hello/paper_marked_length_spectrum_maps/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811602`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_marked_length_spectrum_maps/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_marked_length_spectrum_maps`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_marked_length_spectrum_maps (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `marked_length_spectrum_maps_v1.pdf` and `marked_length_spectrum_maps_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
