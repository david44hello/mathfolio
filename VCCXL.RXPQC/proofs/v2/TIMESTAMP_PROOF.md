# Cryptographic Timestamp Proof — paper_cube_sections_isotropic_constant (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cube_sections_isotropic_constant (v2)`
- **Proof Package Generated:** `2026-12-28 03:29:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cccebf584cbf66cd871b5e7352b55e52640775782cc496c27e2f4e1f6f1d868e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 03:29:06 UTC** (signed by DigiCert, serial `0x32A96E01D5E64AC24BA139023914DEB1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 03:29 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cube_sections_isotropic_constant_v2.pdf` | 471,245 | `96b9f7349f17990c10df72672ff8b29e32fbd382dd75ae18c281d2e103ede81b` |
| `cube_sections_isotropic_constant_v2.tex` | 66,136 | `e9f25857b33a505409c4d302e59d9ee90fc14a29f782d0c67b8a6bb248dfd70f` |
| `cube_sections_isotropic_constant_v2_source.zip` | 23,924 | `f1dde5a8954e8dd4b617a507920f8cc0fbdf277cc266f5b50a621d7038c1c5e7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cccebf584cbf66cd871b5e7352b55e52640775782cc496c27e2f4e1f6f1d868e`) at **`2026-12-28 03:29:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cube_sections_isotropic_constant_v2.pdf.tsr` certifies `cube_sections_isotropic_constant_v2.pdf` (SHA-256 `96b9f7349f17990c10df72672ff8b29e32fbd382dd75ae18c281d2e103ede81b`) at **`2026-12-28 03:29:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cccebf584cbf66cd871b5e7352b55e52640775782cc496c27e2f4e1f6f1d868e`) — **Pending Bitcoin confirmation — submitted 2026-12-28 03:29 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cube_sections_isotropic_constant_v2.pdf.ots` certifies `cube_sections_isotropic_constant_v2.pdf` (SHA-256 `96b9f7349f17990c10df72672ff8b29e32fbd382dd75ae18c281d2e103ede81b`) — **Pending Bitcoin confirmation — submitted 2026-12-28 03:29 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25703746
- **GitHub:** https://github.com/david44hello/paper_cube_sections_isotropic_constant/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25703746`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_cube_sections_isotropic_constant/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_cube_sections_isotropic_constant`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_cube_sections_isotropic_constant (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cube_sections_isotropic_constant_v2.pdf` and `cube_sections_isotropic_constant_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
