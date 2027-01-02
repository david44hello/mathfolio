# Cryptographic Timestamp Proof — paper_joining_distal_pointwise_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_joining_distal_pointwise_averages (v1)`
- **Proof Package Generated:** `2027-01-02 02:45:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0e7d531fb97e43170577e519a466e712837d38560929310795bd773510242283`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 02:45:07 UTC** (signed by DigiCert, serial `0x40630E84FE5D4BB7587125C236B30EFC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 02:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `joining_distal_pointwise_averages_v1.pdf` | 832,685 | `a97a0b03e1003fdd227cfcf35a78980b13c01dd521f43a1ea4997d2139cbb349` |
| `joining_distal_pointwise_averages_v1.tex` | 251,269 | `579c38263b7c381d2e44606141508415b463ce12a638fc4a9daea801cd054f21` |
| `joining_distal_pointwise_averages_v1_source.zip` | 83,043 | `1a199cc8980ce00930c1ac62746a4c7a438838e53086197bcd90681963ff7de1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0e7d531fb97e43170577e519a466e712837d38560929310795bd773510242283`) at **`2027-01-02 02:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `joining_distal_pointwise_averages_v1.pdf.tsr` certifies `joining_distal_pointwise_averages_v1.pdf` (SHA-256 `a97a0b03e1003fdd227cfcf35a78980b13c01dd521f43a1ea4997d2139cbb349`) at **`2027-01-02 02:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0e7d531fb97e43170577e519a466e712837d38560929310795bd773510242283`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `joining_distal_pointwise_averages_v1.pdf.ots` certifies `joining_distal_pointwise_averages_v1.pdf` (SHA-256 `a97a0b03e1003fdd227cfcf35a78980b13c01dd521f43a1ea4997d2139cbb349`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886566
- **GitHub:** https://github.com/david44hello/paper_joining_distal_pointwise_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886566`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_joining_distal_pointwise_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_joining_distal_pointwise_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_joining_distal_pointwise_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `joining_distal_pointwise_averages_v1.pdf` and `joining_distal_pointwise_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
