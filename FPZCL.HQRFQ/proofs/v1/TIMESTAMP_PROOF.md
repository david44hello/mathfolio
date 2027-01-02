# Cryptographic Timestamp Proof — paper_operator_tower_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_operator_tower_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 02:00:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5bfd5285448ae83d385757d475faef5cfa5eebd1e0bb4c18034dc5be56d50b83`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 02:00:06 UTC** (signed by DigiCert, serial `0x796ED41796678296690DB7EBFFFE7203`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 02:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `operator_tower_peeling_v1.pdf` | 721,649 | `1c8523cc60f1fa6420854d9e385d53a3016b1bcc8299315d2d4b700a071f087f` |
| `operator_tower_peeling_v1.tex` | 130,962 | `cdc0a552b62d13e9bb4d006cd04cbe2f643f86f994fb715d7dcea88244a84ba3` |
| `operator_tower_peeling_v1_source.zip` | 39,009 | `0b019912b7a675f5ee8d4a99e932ff1bac118015bcc79e675e9671c01ab35b6f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5bfd5285448ae83d385757d475faef5cfa5eebd1e0bb4c18034dc5be56d50b83`) at **`2027-01-02 02:00:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `operator_tower_peeling_v1.pdf.tsr` certifies `operator_tower_peeling_v1.pdf` (SHA-256 `1c8523cc60f1fa6420854d9e385d53a3016b1bcc8299315d2d4b700a071f087f`) at **`2027-01-02 02:00:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5bfd5285448ae83d385757d475faef5cfa5eebd1e0bb4c18034dc5be56d50b83`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `operator_tower_peeling_v1.pdf.ots` certifies `operator_tower_peeling_v1.pdf` (SHA-256 `1c8523cc60f1fa6420854d9e385d53a3016b1bcc8299315d2d4b700a071f087f`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886517
- **GitHub:** https://github.com/david44hello/paper_operator_tower_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886517`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_operator_tower_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_operator_tower_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_operator_tower_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `operator_tower_peeling_v1.pdf` and `operator_tower_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
