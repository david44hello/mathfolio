# Cryptographic Timestamp Proof — paper_escaped_nematic_textures (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_escaped_nematic_textures (v1)`
- **Proof Package Generated:** `2026-12-26 21:30:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9d71b3c8b19318b150f50fa92b051aed013f76f4ae614098f6eae63123ff2340`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 21:30:22 UTC** (signed by DigiCert, serial `0xE995555E58F1C9C66050F81475B3DEE6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 21:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `escaped_nematic_textures_and_calibrations_v1.pdf` | 813,938 | `4dad5e70aa20e0b4cd2fc7edf231ddfe0f3e6853e5251c60ed28a38958456462` |
| `escaped_nematic_textures_and_calibrations_v1.tex` | 117,592 | `683f8cb27d9f7a6c1bb186e81897c33f95b8e6c0f036d9e18d33b944a353d40f` |
| `escaped_nematic_textures_and_calibrations_v1_source.zip` | 216,173 | `b00f173b7af8869353cf2445155683af593b4f1510e77c29fa12982aa2a2201c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9d71b3c8b19318b150f50fa92b051aed013f76f4ae614098f6eae63123ff2340`) at **`2026-12-26 21:30:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `escaped_nematic_textures_and_calibrations_v1.pdf.tsr` certifies `escaped_nematic_textures_and_calibrations_v1.pdf` (SHA-256 `4dad5e70aa20e0b4cd2fc7edf231ddfe0f3e6853e5251c60ed28a38958456462`) at **`2026-12-26 21:30:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9d71b3c8b19318b150f50fa92b051aed013f76f4ae614098f6eae63123ff2340`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `escaped_nematic_textures_and_calibrations_v1.pdf.ots` certifies `escaped_nematic_textures_and_calibrations_v1.pdf` (SHA-256 `4dad5e70aa20e0b4cd2fc7edf231ddfe0f3e6853e5251c60ed28a38958456462`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25667733
- **GitHub:** https://github.com/david44hello/paper_escaped_nematic_textures/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25667733`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_escaped_nematic_textures/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_escaped_nematic_textures`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_escaped_nematic_textures (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `escaped_nematic_textures_and_calibrations_v1.pdf` and `escaped_nematic_textures_and_calibrations_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
