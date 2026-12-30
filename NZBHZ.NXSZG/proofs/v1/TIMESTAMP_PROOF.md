# Cryptographic Timestamp Proof — paper_austin_structural_conjecture_joinings (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_austin_structural_conjecture_joinings (v1)`
- **Proof Package Generated:** `2026-12-30 02:05:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `99a5bd31f99541320a93a82bc474081762ad00ee1159902384c684ef7a68d228`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 02:05:07 UTC** (signed by DigiCert, serial `0x66F86A1B06218FEC36B49543F9010EC2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 02:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `austin_structural_conjecture_joinings_v1.pdf` | 416,004 | `e8f8906148185cd467208b51611eea0571d04877ccba0983db4bcb27a198db79` |
| `austin_structural_conjecture_joinings_v1.tex` | 46,280 | `486aca58f0c54aa3b76da96c1139119b1653d175f09df2e505ae472d5ff9b2f7` |
| `austin_structural_conjecture_joinings_v1_source.zip` | 16,195 | `d95491a4b63ef1a2e4ad8566f7e4ad69c36e008fec75f73b0743b061fe038940` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `99a5bd31f99541320a93a82bc474081762ad00ee1159902384c684ef7a68d228`) at **`2026-12-30 02:05:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `austin_structural_conjecture_joinings_v1.pdf.tsr` certifies `austin_structural_conjecture_joinings_v1.pdf` (SHA-256 `e8f8906148185cd467208b51611eea0571d04877ccba0983db4bcb27a198db79`) at **`2026-12-30 02:05:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `99a5bd31f99541320a93a82bc474081762ad00ee1159902384c684ef7a68d228`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `austin_structural_conjecture_joinings_v1.pdf.ots` certifies `austin_structural_conjecture_joinings_v1.pdf` (SHA-256 `e8f8906148185cd467208b51611eea0571d04877ccba0983db4bcb27a198db79`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25773920
- **GitHub:** https://github.com/david44hello/paper_austin_structural_conjecture_joinings/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25773920`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_austin_structural_conjecture_joinings/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_austin_structural_conjecture_joinings`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_austin_structural_conjecture_joinings (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `austin_structural_conjecture_joinings_v1.pdf` and `austin_structural_conjecture_joinings_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
