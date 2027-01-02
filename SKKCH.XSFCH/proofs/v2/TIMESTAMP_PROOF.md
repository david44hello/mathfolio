# Cryptographic Timestamp Proof — paper_generic_length_spectrum_surfaces (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_generic_length_spectrum_surfaces (v2)`
- **Proof Package Generated:** `2027-01-02 01:40:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `480455c821048ae10ccee3ffb26ccad89d93d4d4d6fae310f13d462f0ef52911`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 01:40:07 UTC** (signed by DigiCert, serial `0x4350574BD260397F26C8FF970DD0302E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 01:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `generic_length_spectrum_surfaces_v2.pdf` | 959,515 | `ae640cc1590f125ca90afde1e0bba79235b3fc9417fee475111a812261330057` |
| `generic_length_spectrum_surfaces_v2.tex` | 290,462 | `0faaf8c1a50e5f8a3f0435e1ca1b6320467a4c3308bf00d9bc4f3a9a3e9f04ab` |
| `generic_length_spectrum_surfaces_v2_source.zip` | 90,525 | `6d9319eda316fb632a3ad73b7ae0893e3c21148cfdcb23ee7b25d66e57724612` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `480455c821048ae10ccee3ffb26ccad89d93d4d4d6fae310f13d462f0ef52911`) at **`2027-01-02 01:40:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `generic_length_spectrum_surfaces_v2.pdf.tsr` certifies `generic_length_spectrum_surfaces_v2.pdf` (SHA-256 `ae640cc1590f125ca90afde1e0bba79235b3fc9417fee475111a812261330057`) at **`2027-01-02 01:40:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `480455c821048ae10ccee3ffb26ccad89d93d4d4d6fae310f13d462f0ef52911`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `generic_length_spectrum_surfaces_v2.pdf.ots` certifies `generic_length_spectrum_surfaces_v2.pdf` (SHA-256 `ae640cc1590f125ca90afde1e0bba79235b3fc9417fee475111a812261330057`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886596
- **GitHub:** https://github.com/david44hello/paper_generic_length_spectrum_surfaces/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886596`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_generic_length_spectrum_surfaces/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_generic_length_spectrum_surfaces`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_generic_length_spectrum_surfaces (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `generic_length_spectrum_surfaces_v2.pdf` and `generic_length_spectrum_surfaces_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
