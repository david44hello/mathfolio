# Cryptographic Timestamp Proof — paper_hall_ohm_five_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hall_ohm_five_laws (v1)`
- **Proof Package Generated:** `2026-12-29 11:15:56 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1924a22e9ea0475ff29655ad0e0300bd36aded12aa83f8de07faf1da08e154df`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 11:15:50 UTC** (signed by DigiCert, serial `0x01F94BCD94158040DA5CD7FEFD08C7D9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 11:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hall_ohm_five_laws_v1.pdf` | 1,003,924 | `4260bd5d80ca1a8e7c1f74be3f4b1c72ec875983dafd3ca3616c9049ef1a437b` |
| `hall_ohm_five_laws_v1.tex` | 182,707 | `4fa1c90c95edd1f87551ef539494f88eab1b7a67fd11d3236dd434e0edea01f6` |
| `hall_ohm_five_laws_v1_source.zip` | 211,371 | `889caf14926befe7d4635f1fa8c08657c78ca1e374ca233ea92bd3f853ddc84b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1924a22e9ea0475ff29655ad0e0300bd36aded12aa83f8de07faf1da08e154df`) at **`2026-12-29 11:15:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hall_ohm_five_laws_v1.pdf.tsr` certifies `hall_ohm_five_laws_v1.pdf` (SHA-256 `4260bd5d80ca1a8e7c1f74be3f4b1c72ec875983dafd3ca3616c9049ef1a437b`) at **`2026-12-29 11:15:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1924a22e9ea0475ff29655ad0e0300bd36aded12aa83f8de07faf1da08e154df`) — **Pending Bitcoin confirmation — submitted 2026-12-29 11:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hall_ohm_five_laws_v1.pdf.ots` certifies `hall_ohm_five_laws_v1.pdf` (SHA-256 `4260bd5d80ca1a8e7c1f74be3f4b1c72ec875983dafd3ca3616c9049ef1a437b`) — **Pending Bitcoin confirmation — submitted 2026-12-29 11:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25748994
- **GitHub:** https://github.com/david44hello/paper_hall_ohm_five_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25748994`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hall_ohm_five_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hall_ohm_five_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hall_ohm_five_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hall_ohm_five_laws_v1.pdf` and `hall_ohm_five_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
