# Cryptographic Timestamp Proof — paper_billiard_exceptional_pencils (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_billiard_exceptional_pencils (v1)`
- **Proof Package Generated:** `2027-01-02 01:44:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b3a290f2b2c4190adc10dab7189e9fbc3bfed152a5c8c6cabf7b9b00599e0643`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 01:44:07 UTC** (signed by DigiCert, serial `0x5F7634801BFE83D4391A24E4E6A3E8CF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 01:44 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `billiard_exceptional_pencils_v1.pdf` | 378,564 | `8054dcf4a5191fa873966c3abde05cfde133045a43ca4fe628d72cb67ecad5f5` |
| `billiard_exceptional_pencils_v1.tex` | 42,235 | `63a40bf13eeeaa02c149bb77e3e988d7a18c932f3f672b8481ab1d49f023888f` |
| `billiard_exceptional_pencils_v1_source.zip` | 13,415 | `28948e7a96f58ee3e0270d6f4830460f3d2ed8569cf3b23f188a1a6c948a2ec3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b3a290f2b2c4190adc10dab7189e9fbc3bfed152a5c8c6cabf7b9b00599e0643`) at **`2027-01-02 01:44:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `billiard_exceptional_pencils_v1.pdf.tsr` certifies `billiard_exceptional_pencils_v1.pdf` (SHA-256 `8054dcf4a5191fa873966c3abde05cfde133045a43ca4fe628d72cb67ecad5f5`) at **`2027-01-02 01:44:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b3a290f2b2c4190adc10dab7189e9fbc3bfed152a5c8c6cabf7b9b00599e0643`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:44 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `billiard_exceptional_pencils_v1.pdf.ots` certifies `billiard_exceptional_pencils_v1.pdf` (SHA-256 `8054dcf4a5191fa873966c3abde05cfde133045a43ca4fe628d72cb67ecad5f5`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:44 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886251
- **GitHub:** https://github.com/david44hello/paper_billiard_exceptional_pencils/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886251`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_billiard_exceptional_pencils/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_billiard_exceptional_pencils`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_billiard_exceptional_pencils (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `billiard_exceptional_pencils_v1.pdf` and `billiard_exceptional_pencils_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
