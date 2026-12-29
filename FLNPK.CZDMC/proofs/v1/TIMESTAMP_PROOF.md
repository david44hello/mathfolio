# Cryptographic Timestamp Proof — paper_thermoviscous_sound_five_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_thermoviscous_sound_five_laws (v1)`
- **Proof Package Generated:** `2026-12-29 20:11:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5b045b0754ae01e1cb25fab630f70c0dd0de96c88dffa578d12ebb35ba7abf7c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 20:11:22 UTC** (signed by DigiCert, serial `0x33EF7B021F883C62EB72507641551441`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 20:11 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `thermoviscous_sound_five_laws_v1.pdf` | 1,031,712 | `a8c35af36eb2724b8ff3eb446bca9f9347ee1e4c9c42cd00b27783f84b5fa7ac` |
| `thermoviscous_sound_five_laws_v1.tex` | 210,429 | `9b2889a771f4f5ff10ec0fe4e04a8c5aa760c0d09bee06c63bf4d6973a78f806` |
| `thermoviscous_sound_five_laws_v1_source.zip` | 273,330 | `8d1a5dc0ee15d1aac9351979c9253d99259903c3f73d1435d4138ac3cdbbcb5c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5b045b0754ae01e1cb25fab630f70c0dd0de96c88dffa578d12ebb35ba7abf7c`) at **`2026-12-29 20:11:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `thermoviscous_sound_five_laws_v1.pdf.tsr` certifies `thermoviscous_sound_five_laws_v1.pdf` (SHA-256 `a8c35af36eb2724b8ff3eb446bca9f9347ee1e4c9c42cd00b27783f84b5fa7ac`) at **`2026-12-29 20:11:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5b045b0754ae01e1cb25fab630f70c0dd0de96c88dffa578d12ebb35ba7abf7c`) — **Pending Bitcoin confirmation — submitted 2026-12-29 20:11 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `thermoviscous_sound_five_laws_v1.pdf.ots` certifies `thermoviscous_sound_five_laws_v1.pdf` (SHA-256 `a8c35af36eb2724b8ff3eb446bca9f9347ee1e4c9c42cd00b27783f84b5fa7ac`) — **Pending Bitcoin confirmation — submitted 2026-12-29 20:11 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25766931
- **GitHub:** https://github.com/david44hello/paper_thermoviscous_sound_five_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25766931`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_thermoviscous_sound_five_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_thermoviscous_sound_five_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_thermoviscous_sound_five_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `thermoviscous_sound_five_laws_v1.pdf` and `thermoviscous_sound_five_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
