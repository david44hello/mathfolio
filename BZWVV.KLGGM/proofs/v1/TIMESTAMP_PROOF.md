# Cryptographic Timestamp Proof — paper_one_material_number_nonreciprocity (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_one_material_number_nonreciprocity (v1)`
- **Proof Package Generated:** `2026-12-29 09:15:36 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a3bea810acf6a36be9d8b773eabd88ff3c5d1cb431b091f61d3dec12d60c61f8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:15:29 UTC** (signed by DigiCert, serial `0xCB1A02C51D61648B295B82C83D4ADD4A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `one_material_number_nonreciprocity_v1.pdf` | 891,577 | `448e2b79e2827a6d9709b2acca2c27fb9c3d6dafd7b881c6a1c926af625ff347` |
| `one_material_number_nonreciprocity_v1.tex` | 148,323 | `cab920abcdefdb6447ffbee241e0675457bc01815879ac7bcbb13069087f8a1e` |
| `one_material_number_nonreciprocity_v1_source.zip` | 206,230 | `5fe480db790090d83edcf2538d74fa77272a0964b9e94b5de1ecbbc3868c78f1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a3bea810acf6a36be9d8b773eabd88ff3c5d1cb431b091f61d3dec12d60c61f8`) at **`2026-12-29 09:15:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `one_material_number_nonreciprocity_v1.pdf.tsr` certifies `one_material_number_nonreciprocity_v1.pdf` (SHA-256 `448e2b79e2827a6d9709b2acca2c27fb9c3d6dafd7b881c6a1c926af625ff347`) at **`2026-12-29 09:15:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a3bea810acf6a36be9d8b773eabd88ff3c5d1cb431b091f61d3dec12d60c61f8`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `one_material_number_nonreciprocity_v1.pdf.ots` certifies `one_material_number_nonreciprocity_v1.pdf` (SHA-256 `448e2b79e2827a6d9709b2acca2c27fb9c3d6dafd7b881c6a1c926af625ff347`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25746903
- **GitHub:** https://github.com/david44hello/paper_one_material_number_nonreciprocity/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25746903`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_one_material_number_nonreciprocity/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_one_material_number_nonreciprocity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_one_material_number_nonreciprocity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `one_material_number_nonreciprocity_v1.pdf` and `one_material_number_nonreciprocity_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
