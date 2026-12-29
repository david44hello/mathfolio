# Cryptographic Timestamp Proof — paper_gel_swelling_general_shape (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_gel_swelling_general_shape (v1)`
- **Proof Package Generated:** `2026-12-29 09:31:10 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0c5652faad4e55262e4d2849149b4e17ae7f108e06012b2146f0873931cdaf67`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:31:04 UTC** (signed by DigiCert, serial `0x942CD5B7104A57F18CDD9CB85C8BD547`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:31 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `gel_swelling_general_shape_v1.pdf` | 976,528 | `d6daec5dd1afb8a6cdb050a5a974505399535c5e0283b2938bc5949d51823fb4` |
| `gel_swelling_general_shape_v1.tex` | 181,250 | `7a57f94a9b4b2ac9de52a53a7056fbd2f047e8a4401959d79aa3e99d3c469c74` |
| `gel_swelling_general_shape_v1_source.zip` | 185,012 | `cb5879e1428703f4f63ec1973aff708bd06f4d8285ab03be2011dd2eb022cca6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0c5652faad4e55262e4d2849149b4e17ae7f108e06012b2146f0873931cdaf67`) at **`2026-12-29 09:31:04 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `gel_swelling_general_shape_v1.pdf.tsr` certifies `gel_swelling_general_shape_v1.pdf` (SHA-256 `d6daec5dd1afb8a6cdb050a5a974505399535c5e0283b2938bc5949d51823fb4`) at **`2026-12-29 09:31:04 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0c5652faad4e55262e4d2849149b4e17ae7f108e06012b2146f0873931cdaf67`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `gel_swelling_general_shape_v1.pdf.ots` certifies `gel_swelling_general_shape_v1.pdf` (SHA-256 `d6daec5dd1afb8a6cdb050a5a974505399535c5e0283b2938bc5949d51823fb4`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25747388
- **GitHub:** https://github.com/david44hello/paper_gel_swelling_general_shape/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25747388`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_gel_swelling_general_shape/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_gel_swelling_general_shape`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_gel_swelling_general_shape (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `gel_swelling_general_shape_v1.pdf` and `gel_swelling_general_shape_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
