# Cryptographic Timestamp Proof — paper_minimal_hypersurfaces_dimension_nine_and_higher (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_minimal_hypersurfaces_dimension_nine_and_higher (v2)`
- **Proof Package Generated:** `2027-01-01 04:00:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `25dd64b8aec457bc4ac4aebb83667a0dc0abbef82c78dae1c4d2e4c9215ee7a3`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 04:00:08 UTC** (signed by DigiCert, serial `0x0103B0AEEACA58CFC5F1F1C17A132CF8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 04:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `minimal_hypersurfaces_dimension_nine_and_higher_v2.pdf` | 703,221 | `4e611573bd5203db3a59ff388b4d4ee77c23ab3e90f4beb533f2ca2ee3d5bbcd` |
| `minimal_hypersurfaces_dimension_nine_and_higher_v2.tex` | 145,041 | `a5c658c6236850ed9405cf6f9e83dc267b9ba9b3bfb10bf616b294ded81988d7` |
| `minimal_hypersurfaces_dimension_nine_and_higher_v2_source.zip` | 166,781 | `7fb2f140fb9e4923f362db0173524394f45043a468ab732adc9e7c9ed346b388` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `25dd64b8aec457bc4ac4aebb83667a0dc0abbef82c78dae1c4d2e4c9215ee7a3`) at **`2027-01-01 04:00:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `minimal_hypersurfaces_dimension_nine_and_higher_v2.pdf.tsr` certifies `minimal_hypersurfaces_dimension_nine_and_higher_v2.pdf` (SHA-256 `4e611573bd5203db3a59ff388b4d4ee77c23ab3e90f4beb533f2ca2ee3d5bbcd`) at **`2027-01-01 04:00:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `25dd64b8aec457bc4ac4aebb83667a0dc0abbef82c78dae1c4d2e4c9215ee7a3`) — **Pending Bitcoin confirmation — submitted 2027-01-01 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `minimal_hypersurfaces_dimension_nine_and_higher_v2.pdf.ots` certifies `minimal_hypersurfaces_dimension_nine_and_higher_v2.pdf` (SHA-256 `4e611573bd5203db3a59ff388b4d4ee77c23ab3e90f4beb533f2ca2ee3d5bbcd`) — **Pending Bitcoin confirmation — submitted 2027-01-01 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25857633
- **GitHub:** https://github.com/david44hello/paper_minimal_hypersurfaces_dimension_nine_and_higher/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25857633`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_minimal_hypersurfaces_dimension_nine_and_higher/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_minimal_hypersurfaces_dimension_nine_and_higher`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_minimal_hypersurfaces_dimension_nine_and_higher (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `minimal_hypersurfaces_dimension_nine_and_higher_v2.pdf` and `minimal_hypersurfaces_dimension_nine_and_higher_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
