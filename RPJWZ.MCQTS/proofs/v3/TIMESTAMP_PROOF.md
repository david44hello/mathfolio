# Cryptographic Timestamp Proof — paper_sign_fields_multiple_ergodic_averages (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_sign_fields_multiple_ergodic_averages (v3)`
- **Proof Package Generated:** `2027-01-01 14:15:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `22429226906039b6228ab74a683d12a1c14bf131c788f5abf0fae3e1d1be9e28`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 14:15:08 UTC** (signed by DigiCert, serial `0x567E0647273670C0F398497978C9D798`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 14:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `sign_fields_multiple_ergodic_averages_v3.pdf` | 1,485,560 | `45f26b578ea2ced1aa60b6a55cfb9422c784761c9df905a6bbff63ded879f5ba` |
| `sign_fields_multiple_ergodic_averages_v3.tex` | 661,031 | `0b4298db102f91c91b116f01a1dbf5d88046b1b88bbca7769e9145f4aa6e63c3` |
| `sign_fields_multiple_ergodic_averages_v3_source.zip` | 216,394 | `6f5e67af944507da30609a6900f70e5d5b1d57922923f5b01ec1bb87bf96f4a7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `22429226906039b6228ab74a683d12a1c14bf131c788f5abf0fae3e1d1be9e28`) at **`2027-01-01 14:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `sign_fields_multiple_ergodic_averages_v3.pdf.tsr` certifies `sign_fields_multiple_ergodic_averages_v3.pdf` (SHA-256 `45f26b578ea2ced1aa60b6a55cfb9422c784761c9df905a6bbff63ded879f5ba`) at **`2027-01-01 14:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `22429226906039b6228ab74a683d12a1c14bf131c788f5abf0fae3e1d1be9e28`) — **Pending Bitcoin confirmation — submitted 2027-01-01 14:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `sign_fields_multiple_ergodic_averages_v3.pdf.ots` certifies `sign_fields_multiple_ergodic_averages_v3.pdf` (SHA-256 `45f26b578ea2ced1aa60b6a55cfb9422c784761c9df905a6bbff63ded879f5ba`) — **Pending Bitcoin confirmation — submitted 2027-01-01 14:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25867645
- **GitHub:** https://github.com/david44hello/paper_sign_fields_multiple_ergodic_averages/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25867645`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_sign_fields_multiple_ergodic_averages/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_sign_fields_multiple_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_sign_fields_multiple_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `sign_fields_multiple_ergodic_averages_v3.pdf` and `sign_fields_multiple_ergodic_averages_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
