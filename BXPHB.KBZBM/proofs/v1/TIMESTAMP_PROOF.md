# Cryptographic Timestamp Proof — paper_zonotope_radii_stationary_threshold (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_zonotope_radii_stationary_threshold (v1)`
- **Proof Package Generated:** `2026-12-27 16:45:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `69d93966731386b8307df9c89d9ece4ebe09fba82c1a79bacbe598f4eab848bc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 16:45:32 UTC** (signed by DigiCert, serial `0x4AD337E8F94F76599F114451744F71FC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 16:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `zonotope_radii_stationary_threshold_v1.pdf` | 481,292 | `46deec04bfd5729245a6e654410dde38401e91bfadeea61edf0571dc28ee9c46` |
| `zonotope_radii_stationary_threshold_v1.tex` | 69,514 | `221c252c3b742d4669550ff1a4df595a31d5d94afeaf7020a0c2dcfd35e9edfc` |
| `zonotope_radii_stationary_threshold_v1_source.zip` | 26,260 | `4f10d8a1ea24258e13085cec9f323595e5df64db2e90c8722ee41184856aa959` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `69d93966731386b8307df9c89d9ece4ebe09fba82c1a79bacbe598f4eab848bc`) at **`2026-12-27 16:45:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `zonotope_radii_stationary_threshold_v1.pdf.tsr` certifies `zonotope_radii_stationary_threshold_v1.pdf` (SHA-256 `46deec04bfd5729245a6e654410dde38401e91bfadeea61edf0571dc28ee9c46`) at **`2026-12-27 16:45:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `69d93966731386b8307df9c89d9ece4ebe09fba82c1a79bacbe598f4eab848bc`) — **Pending Bitcoin confirmation — submitted 2026-12-27 16:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `zonotope_radii_stationary_threshold_v1.pdf.ots` certifies `zonotope_radii_stationary_threshold_v1.pdf` (SHA-256 `46deec04bfd5729245a6e654410dde38401e91bfadeea61edf0571dc28ee9c46`) — **Pending Bitcoin confirmation — submitted 2026-12-27 16:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25692127
- **GitHub:** https://github.com/david44hello/paper_zonotope_radii_stationary_threshold/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25692127`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_zonotope_radii_stationary_threshold/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_zonotope_radii_stationary_threshold`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_zonotope_radii_stationary_threshold (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `zonotope_radii_stationary_threshold_v1.pdf` and `zonotope_radii_stationary_threshold_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
