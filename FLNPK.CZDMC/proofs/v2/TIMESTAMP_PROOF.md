# Cryptographic Timestamp Proof — paper_thermoviscous_sound_five_laws (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_thermoviscous_sound_five_laws (v2)`
- **Proof Package Generated:** `2026-12-30 11:20:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `84566a558641d1da762334741b7753fca081c36479f570cbb17c4f02c7a017de`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 11:20:07 UTC** (signed by DigiCert, serial `0x5B40C65DB451AEB4A6CF122B5C24E7BF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 11:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `thermoviscous_sound_five_laws_v2.pdf` | 1,035,158 | `873a15584611f12bef36eae1785a42881b6e136b455d70dcbfcb1b2a0c24d21e` |
| `thermoviscous_sound_five_laws_v2.tex` | 213,203 | `e0372208b4059ee7b362a581fed6fcdfc263add631412bec72e79cd32bf09100` |
| `thermoviscous_sound_five_laws_v2_source.zip` | 274,244 | `d50a48c505120344b61dab92caad1be7fd24d2f19839bbff018469f766994bdb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `84566a558641d1da762334741b7753fca081c36479f570cbb17c4f02c7a017de`) at **`2026-12-30 11:20:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `thermoviscous_sound_five_laws_v2.pdf.tsr` certifies `thermoviscous_sound_five_laws_v2.pdf` (SHA-256 `873a15584611f12bef36eae1785a42881b6e136b455d70dcbfcb1b2a0c24d21e`) at **`2026-12-30 11:20:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `84566a558641d1da762334741b7753fca081c36479f570cbb17c4f02c7a017de`) — **Pending Bitcoin confirmation — submitted 2026-12-30 11:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `thermoviscous_sound_five_laws_v2.pdf.ots` certifies `thermoviscous_sound_five_laws_v2.pdf` (SHA-256 `873a15584611f12bef36eae1785a42881b6e136b455d70dcbfcb1b2a0c24d21e`) — **Pending Bitcoin confirmation — submitted 2026-12-30 11:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25789254
- **GitHub:** https://github.com/david44hello/paper_thermoviscous_sound_five_laws/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25789254`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_thermoviscous_sound_five_laws/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_thermoviscous_sound_five_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_thermoviscous_sound_five_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `thermoviscous_sound_five_laws_v2.pdf` and `thermoviscous_sound_five_laws_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
