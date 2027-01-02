# Cryptographic Timestamp Proof — paper_heisenberg_group_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_heisenberg_group_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 09:51:59 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5cd7badb81be8266c0353cdcc7142fae69c2ccb03bd7f28194b3122c41dda8d4`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 09:51:27 UTC** (signed by DigiCert, serial `0x5370E1965ADFD03F9008488A07A672C1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 09:51 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `heisenberg_group_peeling_v1.pdf` | 755,695 | `ca1d06e9c0a6509418715a23035ce262a9f1d084e6e3f089c1a2224d318a07fc` |
| `heisenberg_group_peeling_v1.tex` | 148,842 | `9c18f74ab55537fb9f6f1338562b897193cd67590c8e2ccba360d16a9d3e14e0` |
| `heisenberg_group_peeling_v1_source.zip` | 46,214 | `c326d9e474dd02a4c1e9ca2ee01d4b6752c23dc79b61f715a1858c9b06c5fe96` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5cd7badb81be8266c0353cdcc7142fae69c2ccb03bd7f28194b3122c41dda8d4`) at **`2027-01-02 09:51:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `heisenberg_group_peeling_v1.pdf.tsr` certifies `heisenberg_group_peeling_v1.pdf` (SHA-256 `ca1d06e9c0a6509418715a23035ce262a9f1d084e6e3f089c1a2224d318a07fc`) at **`2027-01-02 09:51:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5cd7badb81be8266c0353cdcc7142fae69c2ccb03bd7f28194b3122c41dda8d4`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `heisenberg_group_peeling_v1.pdf.ots` certifies `heisenberg_group_peeling_v1.pdf` (SHA-256 `ca1d06e9c0a6509418715a23035ce262a9f1d084e6e3f089c1a2224d318a07fc`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25893715
- **GitHub:** https://github.com/david44hello/paper_heisenberg_group_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25893715`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_heisenberg_group_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_heisenberg_group_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_heisenberg_group_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `heisenberg_group_peeling_v1.pdf` and `heisenberg_group_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
