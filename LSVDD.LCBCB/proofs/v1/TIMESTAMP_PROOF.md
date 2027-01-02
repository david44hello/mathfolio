# Cryptographic Timestamp Proof — paper_semifinite_ratio_weighted_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_semifinite_ratio_weighted_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 11:57:00 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c7235bc6cfffe8474d89a38a13b3583d4068d182be4bb9fe3d2d1a4587b59129`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 11:56:54 UTC** (signed by DigiCert, serial `0x9183D63C4E38365AC1AB8487FFEF1D14`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 11:56 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `semifinite_ratio_weighted_peeling_v1.pdf` | 756,073 | `7086079c6b3ed2b4bc1f3f37bfe29d2f0cde861803890f6a6257230e6bbdf68d` |
| `semifinite_ratio_weighted_peeling_v1.tex` | 144,087 | `dd9e7485b27649dbcd846ff5bb247c2fd60278a8b19e092ac1659643cb729a96` |
| `semifinite_ratio_weighted_peeling_v1_source.zip` | 44,572 | `630bbb928382f6eab553ec806fa3a68de23082b990cc1e7f98cedcff48ba6008` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c7235bc6cfffe8474d89a38a13b3583d4068d182be4bb9fe3d2d1a4587b59129`) at **`2027-01-02 11:56:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `semifinite_ratio_weighted_peeling_v1.pdf.tsr` certifies `semifinite_ratio_weighted_peeling_v1.pdf` (SHA-256 `7086079c6b3ed2b4bc1f3f37bfe29d2f0cde861803890f6a6257230e6bbdf68d`) at **`2027-01-02 11:56:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c7235bc6cfffe8474d89a38a13b3583d4068d182be4bb9fe3d2d1a4587b59129`) — **Pending Bitcoin confirmation — submitted 2027-01-02 11:56 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `semifinite_ratio_weighted_peeling_v1.pdf.ots` certifies `semifinite_ratio_weighted_peeling_v1.pdf` (SHA-256 `7086079c6b3ed2b4bc1f3f37bfe29d2f0cde861803890f6a6257230e6bbdf68d`) — **Pending Bitcoin confirmation — submitted 2027-01-02 11:56 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25895468
- **GitHub:** https://github.com/david44hello/paper_semifinite_ratio_weighted_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25895468`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_semifinite_ratio_weighted_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_semifinite_ratio_weighted_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_semifinite_ratio_weighted_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `semifinite_ratio_weighted_peeling_v1.pdf` and `semifinite_ratio_weighted_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
