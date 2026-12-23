# Cryptographic Timestamp Proof — paper_uniform-adelic-open-image-geometric-frey-mazur (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_uniform-adelic-open-image-geometric-frey-mazur (v2)`
- **Proof Package Generated:** `2026-12-23 11:36:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1bb1aeb09d406238fe9c72e3410949356bc070743f24c65589df29b7062252c8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 11:36:28 UTC** (signed by DigiCert, serial `0xD25471ACC4BD58B143567C90E576B6C4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 11:36 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `uniform_adelic_open_image_geometric_frey_mazur_v2_frozen.pdf` | 537,270 | `2c165bf2be41ec4875bcb0e884e108532797c992baaf2727704b9fb96ad36903` |
| `uniform_adelic_open_image_geometric_frey_mazur_v2.tex` | 62,331 | `59bb0cd3218237627b653d35a832a33d14ca2187619451401778c32fca7d3c34` |
| `uniform_adelic_open_image_geometric_frey_mazur_v2_source.zip` | 22,775 | `520a1ab5a6cf65d49001fa7316d186b0e317c9a2f3c18af101ee369f8ec42ba6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1bb1aeb09d406238fe9c72e3410949356bc070743f24c65589df29b7062252c8`) at **`2026-12-23 11:36:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `uniform_adelic_open_image_geometric_frey_mazur_v2_frozen.pdf.tsr` certifies `uniform_adelic_open_image_geometric_frey_mazur_v2_frozen.pdf` (SHA-256 `2c165bf2be41ec4875bcb0e884e108532797c992baaf2727704b9fb96ad36903`) at **`2026-12-23 11:36:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1bb1aeb09d406238fe9c72e3410949356bc070743f24c65589df29b7062252c8`) — **Pending Bitcoin confirmation — submitted 2026-12-23 11:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `uniform_adelic_open_image_geometric_frey_mazur_v2_frozen.pdf.ots` certifies `uniform_adelic_open_image_geometric_frey_mazur_v2_frozen.pdf` (SHA-256 `2c165bf2be41ec4875bcb0e884e108532797c992baaf2727704b9fb96ad36903`) — **Pending Bitcoin confirmation — submitted 2026-12-23 11:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25563094
- **GitHub:** https://github.com/david44hello/paper_uniform-adelic-open-image-geometric-frey-mazur/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25563094`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_uniform-adelic-open-image-geometric-frey-mazur/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_uniform-adelic-open-image-geometric-frey-mazur`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_uniform-adelic-open-image-geometric-frey-mazur (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `uniform_adelic_open_image_geometric_frey_mazur_v2_frozen.pdf` and `uniform_adelic_open_image_geometric_frey_mazur_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
