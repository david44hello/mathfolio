# Cryptographic Timestamp Proof — paper_cube_hyperplane_sections_slicing (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cube_hyperplane_sections_slicing (v1)`
- **Proof Package Generated:** `2026-12-27 04:20:50 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3ff2eeb50d93986f1b4fab15ebad6b928b8dcd3116c16daf1814b90a7aa19fa7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 04:20:47 UTC** (signed by DigiCert, serial `0xAABC3A644E61F6B398AA39B5622D4FE1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 04:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cube_hyperplane_sections_slicing_v1.pdf` | 573,684 | `782e657d780d38cd84c02bdc8f09d4031483f96d86580f02ce6b90d838c8ee73` |
| `cube_hyperplane_sections_slicing_v1.tex` | 102,803 | `4623b380a82b5b57bdcce1ea1b091594a70e1b0954339b6bbedb02cdc40ee7cb` |
| `cube_hyperplane_sections_slicing_v1_source.zip` | 39,693 | `f983f13ed2ffb05b392b790e699cf1d948e6aeff3453caf335a7fdcb393a4657` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3ff2eeb50d93986f1b4fab15ebad6b928b8dcd3116c16daf1814b90a7aa19fa7`) at **`2026-12-27 04:20:47 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cube_hyperplane_sections_slicing_v1.pdf.tsr` certifies `cube_hyperplane_sections_slicing_v1.pdf` (SHA-256 `782e657d780d38cd84c02bdc8f09d4031483f96d86580f02ce6b90d838c8ee73`) at **`2026-12-27 04:20:47 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3ff2eeb50d93986f1b4fab15ebad6b928b8dcd3116c16daf1814b90a7aa19fa7`) — **Pending Bitcoin confirmation — submitted 2026-12-27 04:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cube_hyperplane_sections_slicing_v1.pdf.ots` certifies `cube_hyperplane_sections_slicing_v1.pdf` (SHA-256 `782e657d780d38cd84c02bdc8f09d4031483f96d86580f02ce6b90d838c8ee73`) — **Pending Bitcoin confirmation — submitted 2026-12-27 04:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cube_hyperplane_sections_slicing_v1.pdf` and `cube_hyperplane_sections_slicing_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
