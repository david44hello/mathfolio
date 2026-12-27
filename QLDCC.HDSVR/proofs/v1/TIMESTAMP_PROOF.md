# Cryptographic Timestamp Proof — paper_coherent_phase_separation_finite_solids (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_coherent_phase_separation_finite_solids (v1)`
- **Proof Package Generated:** `2026-12-27 02:59:34 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3626d4bbaf2d6773d7f786eb8a69aa37e62c2073721d029c49779a94c25acfdb`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 02:59:27 UTC** (signed by DigiCert, serial `0x4498F7B894EB56352E86511780303B6F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 02:59 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `coherent_phase_separation_in_finite_solids_v1.pdf` | 943,556 | `e60f0d87eab3ca92847bbb77a619d712ce18a3fc05f4852cbf6f4d6d306bcdce` |
| `coherent_phase_separation_in_finite_solids_v1.tex` | 179,629 | `987a595ac4329d4b393ac955ce6218f496a55e20521863966f6ace4dd60bfa5b` |
| `coherent_phase_separation_in_finite_solids_v1_source.zip` | 250,112 | `d33112b646ec1535796798c07e082ecb5707b058705c369ab292267785c5cfa6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3626d4bbaf2d6773d7f786eb8a69aa37e62c2073721d029c49779a94c25acfdb`) at **`2026-12-27 02:59:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `coherent_phase_separation_in_finite_solids_v1.pdf.tsr` certifies `coherent_phase_separation_in_finite_solids_v1.pdf` (SHA-256 `e60f0d87eab3ca92847bbb77a619d712ce18a3fc05f4852cbf6f4d6d306bcdce`) at **`2026-12-27 02:59:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3626d4bbaf2d6773d7f786eb8a69aa37e62c2073721d029c49779a94c25acfdb`) — **Pending Bitcoin confirmation — submitted 2026-12-27 02:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `coherent_phase_separation_in_finite_solids_v1.pdf.ots` certifies `coherent_phase_separation_in_finite_solids_v1.pdf` (SHA-256 `e60f0d87eab3ca92847bbb77a619d712ce18a3fc05f4852cbf6f4d6d306bcdce`) — **Pending Bitcoin confirmation — submitted 2026-12-27 02:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25673936
- **GitHub:** https://github.com/david44hello/paper_coherent_phase_separation_finite_solids/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25673936`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_coherent_phase_separation_finite_solids/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_coherent_phase_separation_finite_solids`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_coherent_phase_separation_finite_solids (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `coherent_phase_separation_in_finite_solids_v1.pdf` and `coherent_phase_separation_in_finite_solids_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
