# Cryptographic Timestamp Proof — paper_transfer_operator_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_transfer_operator_peeling (v1)`
- **Proof Package Generated:** `2027-01-01 23:53:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4406a1f0f794d475d293092649dbe4eb687dc503a114eef5d945a892eb9827f9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 23:53:08 UTC** (signed by DigiCert, serial `0x624424F9797B54B6752DE48447CD9443`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 23:53 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `transfer_operator_peeling_v1.pdf` | 647,041 | `c5e973fc1ff7fd8dc49bc4fe559d16890c723da3ada8d3d785e054876e0677c9` |
| `transfer_operator_peeling_v1.tex` | 103,783 | `df613b5f86896e4af3dda0ccaa3bde82340a17c8a27da205dff9b95a5ea27041` |
| `transfer_operator_peeling_v1_source.zip` | 33,067 | `96f105216408e139207bb0fb7c496d8b47d26fd318a90bae1a8b7a9f7a39902c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4406a1f0f794d475d293092649dbe4eb687dc503a114eef5d945a892eb9827f9`) at **`2027-01-01 23:53:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `transfer_operator_peeling_v1.pdf.tsr` certifies `transfer_operator_peeling_v1.pdf` (SHA-256 `c5e973fc1ff7fd8dc49bc4fe559d16890c723da3ada8d3d785e054876e0677c9`) at **`2027-01-01 23:53:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4406a1f0f794d475d293092649dbe4eb687dc503a114eef5d945a892eb9827f9`) — **Pending Bitcoin confirmation — submitted 2027-01-01 23:53 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `transfer_operator_peeling_v1.pdf.ots` certifies `transfer_operator_peeling_v1.pdf` (SHA-256 `c5e973fc1ff7fd8dc49bc4fe559d16890c723da3ada8d3d785e054876e0677c9`) — **Pending Bitcoin confirmation — submitted 2027-01-01 23:53 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25882532
- **GitHub:** https://github.com/david44hello/paper_transfer_operator_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25882532`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_transfer_operator_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_transfer_operator_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_transfer_operator_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `transfer_operator_peeling_v1.pdf` and `transfer_operator_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
