# Cryptographic Timestamp Proof — paper_sign_fields_multiple_ergodic_averages (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_sign_fields_multiple_ergodic_averages (v2)`
- **Proof Package Generated:** `2027-01-01 11:30:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `13f1d74c879fd79cb79a90ca182f9310a8fa16bf74ddde04ab0025d147bf2915`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 11:30:06 UTC** (signed by DigiCert, serial `0xC545ED41D08CECC25E774C792B1AAEA6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 11:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `sign_fields_multiple_ergodic_averages_v2.pdf` | 1,423,130 | `1982a1603dd7d14a2800db643418cb51ad01b444e53a845b0d1be4d583246567` |
| `sign_fields_multiple_ergodic_averages_v2.tex` | 619,216 | `c063157feed9aca68c567c18dc81a1063ed117f629bc2f00de751a8466c99cae` |
| `sign_fields_multiple_ergodic_averages_v2_source.zip` | 203,283 | `b63ae7f7e563cf8dd9f93662f029abaf4d79a6e9e7852b8e2d5b1ae9604addb7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `13f1d74c879fd79cb79a90ca182f9310a8fa16bf74ddde04ab0025d147bf2915`) at **`2027-01-01 11:30:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `sign_fields_multiple_ergodic_averages_v2.pdf.tsr` certifies `sign_fields_multiple_ergodic_averages_v2.pdf` (SHA-256 `1982a1603dd7d14a2800db643418cb51ad01b444e53a845b0d1be4d583246567`) at **`2027-01-01 11:30:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `13f1d74c879fd79cb79a90ca182f9310a8fa16bf74ddde04ab0025d147bf2915`) — **Pending Bitcoin confirmation — submitted 2027-01-01 11:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `sign_fields_multiple_ergodic_averages_v2.pdf.ots` certifies `sign_fields_multiple_ergodic_averages_v2.pdf` (SHA-256 `1982a1603dd7d14a2800db643418cb51ad01b444e53a845b0d1be4d583246567`) — **Pending Bitcoin confirmation — submitted 2027-01-01 11:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25864733
- **GitHub:** https://github.com/david44hello/paper_sign_fields_multiple_ergodic_averages/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25864733`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_sign_fields_multiple_ergodic_averages/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_sign_fields_multiple_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_sign_fields_multiple_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `sign_fields_multiple_ergodic_averages_v2.pdf` and `sign_fields_multiple_ergodic_averages_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
