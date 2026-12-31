# Cryptographic Timestamp Proof — paper_unconditional_null_affine_sections (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_unconditional_null_affine_sections (v1)`
- **Proof Package Generated:** `2026-12-31 15:40:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3df831c84c57b2f48cbf60ef7999a82622ca2ed61917fc2356fde5cb789760e3`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 15:40:09 UTC** (signed by DigiCert, serial `0x23A0ECCFF88CECD2C263A260DCD1FD15`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 15:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `unconditional_null_affine_sections_v1.pdf` | 3,985,401 | `a9d24acb9d3c0922c6e73c6e00010660f3aceeabd683fd68904056b7ebb605e3` |
| `unconditional_null_affine_sections_v1.tex` | 1,934,967 | `b3a611a9aeb9a43a36f69342c8210d0009c318e51c30eefe546402e741e54a28` |
| `unconditional_null_affine_sections_v1_source.zip` | 641,807 | `63b5871cbdf3083652eeea0078909bf75419fd9b881148e157ee5f4678c64349` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3df831c84c57b2f48cbf60ef7999a82622ca2ed61917fc2356fde5cb789760e3`) at **`2026-12-31 15:40:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `unconditional_null_affine_sections_v1.pdf.tsr` certifies `unconditional_null_affine_sections_v1.pdf` (SHA-256 `a9d24acb9d3c0922c6e73c6e00010660f3aceeabd683fd68904056b7ebb605e3`) at **`2026-12-31 15:40:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3df831c84c57b2f48cbf60ef7999a82622ca2ed61917fc2356fde5cb789760e3`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `unconditional_null_affine_sections_v1.pdf.ots` certifies `unconditional_null_affine_sections_v1.pdf` (SHA-256 `a9d24acb9d3c0922c6e73c6e00010660f3aceeabd683fd68904056b7ebb605e3`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25838394
- **GitHub:** https://github.com/david44hello/paper_unconditional_null_affine_sections/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25838394`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_unconditional_null_affine_sections/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_unconditional_null_affine_sections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_unconditional_null_affine_sections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `unconditional_null_affine_sections_v1.pdf` and `unconditional_null_affine_sections_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
