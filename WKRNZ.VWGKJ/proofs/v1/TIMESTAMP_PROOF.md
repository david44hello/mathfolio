# Cryptographic Timestamp Proof — paper_melting_freezing_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_melting_freezing_laws (v1)`
- **Proof Package Generated:** `2026-12-30 01:08:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `17a7958f4e6a8be15bbcfce66c0427da0daa6593a0e7cc286612529ae5018148`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 01:08:09 UTC** (signed by DigiCert, serial `0xF54006B70AC2222A84C1056FC20CC072`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 01:08 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `melting_freezing_laws_v1.pdf` | 856,602 | `7e7de4609defaf0b21e672b3fec8db54ad5045fa0b8fe0903d718a16ff79a1ff` |
| `melting_freezing_laws_v1.tex` | 167,191 | `e2ce4f4b60ff1f0be23e7487cc07e08069f06e1487c4690148e96cf524253836` |
| `melting_freezing_laws_v1_source.zip` | 184,571 | `e726e312333c64d1dbcbd41de1dcce35163d6fa1f227e990de776c6063f22dbe` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `17a7958f4e6a8be15bbcfce66c0427da0daa6593a0e7cc286612529ae5018148`) at **`2026-12-30 01:08:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `melting_freezing_laws_v1.pdf.tsr` certifies `melting_freezing_laws_v1.pdf` (SHA-256 `7e7de4609defaf0b21e672b3fec8db54ad5045fa0b8fe0903d718a16ff79a1ff`) at **`2026-12-30 01:08:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `17a7958f4e6a8be15bbcfce66c0427da0daa6593a0e7cc286612529ae5018148`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:08 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `melting_freezing_laws_v1.pdf.ots` certifies `melting_freezing_laws_v1.pdf` (SHA-256 `7e7de4609defaf0b21e672b3fec8db54ad5045fa0b8fe0903d718a16ff79a1ff`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:08 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771424
- **GitHub:** https://github.com/david44hello/paper_melting_freezing_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771424`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_melting_freezing_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_melting_freezing_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_melting_freezing_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `melting_freezing_laws_v1.pdf` and `melting_freezing_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
