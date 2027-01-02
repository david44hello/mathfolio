# Cryptographic Timestamp Proof — paper_carlsson_aspherical_gap_ten (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_aspherical_gap_ten (v2)`
- **Proof Package Generated:** `2027-01-02 11:57:55 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d753029c9d32f95662e8251c3d9c35f62c7afa67ce026c6be8e1cf53c499a7e2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 11:57:49 UTC** (signed by DigiCert, serial `0x2E6D0A5984515F229140D038B2165BC9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 11:57 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_aspherical_gap_ten_v2.pdf` | 2,180,158 | `db970d7974e64463ee1ce1c0d98f93d2cfb37dbb09d0e88d938c113b0ec4d2f1` |
| `carlsson_aspherical_gap_ten_v2.tex` | 1,061,919 | `d504a714887f55dd93b968816442ad7c6e442ca99a64e63b7755ca4648462f73` |
| `carlsson_aspherical_gap_ten_v2_source.zip` | 344,078 | `22ea13913005d0623a7beccae1708368ea76f0ab77d86b3d9fa7a4c4d89760a5` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d753029c9d32f95662e8251c3d9c35f62c7afa67ce026c6be8e1cf53c499a7e2`) at **`2027-01-02 11:57:49 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_aspherical_gap_ten_v2.pdf.tsr` certifies `carlsson_aspherical_gap_ten_v2.pdf` (SHA-256 `db970d7974e64463ee1ce1c0d98f93d2cfb37dbb09d0e88d938c113b0ec4d2f1`) at **`2027-01-02 11:57:49 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d753029c9d32f95662e8251c3d9c35f62c7afa67ce026c6be8e1cf53c499a7e2`) — **Pending Bitcoin confirmation — submitted 2027-01-02 11:57 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_aspherical_gap_ten_v2.pdf.ots` certifies `carlsson_aspherical_gap_ten_v2.pdf` (SHA-256 `db970d7974e64463ee1ce1c0d98f93d2cfb37dbb09d0e88d938c113b0ec4d2f1`) — **Pending Bitcoin confirmation — submitted 2027-01-02 11:57 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25895472
- **GitHub:** https://github.com/david44hello/paper_carlsson_aspherical_gap_ten/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25895472`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_aspherical_gap_ten/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_aspherical_gap_ten`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_aspherical_gap_ten (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_aspherical_gap_ten_v2.pdf` and `carlsson_aspherical_gap_ten_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
