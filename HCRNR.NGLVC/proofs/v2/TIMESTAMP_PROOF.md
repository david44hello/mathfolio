# Cryptographic Timestamp Proof — paper_unconditional_null_affine_sections (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_unconditional_null_affine_sections (v2)`
- **Proof Package Generated:** `2027-01-01 06:20:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d0e11bf97fa76f29eefbaeeba2bbbcbb7f761cd5588787426468a885c2d98747`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 06:20:06 UTC** (signed by DigiCert, serial `0xD6A90135B7607135D900A2698E1F4DFD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 06:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `unconditional_null_affine_sections_v2.pdf` | 4,067,630 | `aa3a1ec9a929d6bc5182214e41bbfb4013f97e25b7d8b899be696efdf2bf9895` |
| `unconditional_null_affine_sections_v2.tex` | 1,985,021 | `829cdc3f617d36ab253dd5b0ad954f4e7e75a35e70037e3084bbc665b519dbac` |
| `unconditional_null_affine_sections_v2_source.zip` | 658,501 | `ab1a15486e97a4c945f88acbbdbcd5c51dc824192a7da5ea842a097a4dd3bed1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d0e11bf97fa76f29eefbaeeba2bbbcbb7f761cd5588787426468a885c2d98747`) at **`2027-01-01 06:20:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `unconditional_null_affine_sections_v2.pdf.tsr` certifies `unconditional_null_affine_sections_v2.pdf` (SHA-256 `aa3a1ec9a929d6bc5182214e41bbfb4013f97e25b7d8b899be696efdf2bf9895`) at **`2027-01-01 06:20:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d0e11bf97fa76f29eefbaeeba2bbbcbb7f761cd5588787426468a885c2d98747`) — **Pending Bitcoin confirmation — submitted 2027-01-01 06:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `unconditional_null_affine_sections_v2.pdf.ots` certifies `unconditional_null_affine_sections_v2.pdf` (SHA-256 `aa3a1ec9a929d6bc5182214e41bbfb4013f97e25b7d8b899be696efdf2bf9895`) — **Pending Bitcoin confirmation — submitted 2027-01-01 06:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25859317
- **GitHub:** https://github.com/david44hello/paper_unconditional_null_affine_sections/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25859317`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_unconditional_null_affine_sections/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_unconditional_null_affine_sections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_unconditional_null_affine_sections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `unconditional_null_affine_sections_v2.pdf` and `unconditional_null_affine_sections_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
