# Cryptographic Timestamp Proof — paper_billiard_phase_strips (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_billiard_phase_strips (v1)`
- **Proof Package Generated:** `2027-01-01 08:40:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2c56c013fed77c24a196213c7b3aa74a47e4f638512c034e6502d5194bf5cfb7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 08:40:06 UTC** (signed by DigiCert, serial `0xEE1452F73064CDF262A43C4DC8AFACA5`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 08:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `billiard_phase_strips_v1.pdf` | 838,703 | `7694de854b1e6fc0df91e4b1444780922272e62232b509ff34346c05dba2a637` |
| `billiard_phase_strips_v1.tex` | 249,507 | `feda537da77df20f35dc7add886950b00b2ba8062e912c0d8b4ed3c5e32a43b4` |
| `billiard_phase_strips_v1_source.zip` | 81,571 | `0663082132fc01921944d27f1732d97d5950e998da3b0d6d380f89bed050a4ed` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2c56c013fed77c24a196213c7b3aa74a47e4f638512c034e6502d5194bf5cfb7`) at **`2027-01-01 08:40:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `billiard_phase_strips_v1.pdf.tsr` certifies `billiard_phase_strips_v1.pdf` (SHA-256 `7694de854b1e6fc0df91e4b1444780922272e62232b509ff34346c05dba2a637`) at **`2027-01-01 08:40:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2c56c013fed77c24a196213c7b3aa74a47e4f638512c034e6502d5194bf5cfb7`) — **Pending Bitcoin confirmation — submitted 2027-01-01 08:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `billiard_phase_strips_v1.pdf.ots` certifies `billiard_phase_strips_v1.pdf` (SHA-256 `7694de854b1e6fc0df91e4b1444780922272e62232b509ff34346c05dba2a637`) — **Pending Bitcoin confirmation — submitted 2027-01-01 08:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25861478
- **GitHub:** https://github.com/david44hello/paper_billiard_phase_strips/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25861478`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_billiard_phase_strips/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_billiard_phase_strips`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_billiard_phase_strips (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `billiard_phase_strips_v1.pdf` and `billiard_phase_strips_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
