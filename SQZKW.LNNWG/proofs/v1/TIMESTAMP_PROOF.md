# Cryptographic Timestamp Proof — paper_singleton_sections_digit_sets (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_singleton_sections_digit_sets (v1)`
- **Proof Package Generated:** `2026-12-29 10:56:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `772c6f71be6d807f0e0895ba4eb91f9a11246b436f932166c1425e4cf79b2ad7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 10:56:02 UTC** (signed by DigiCert, serial `0x67F1E0B7BB39DCAE321AFFF3AD26ECDE`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 10:56 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `singleton_sections_digit_sets_v1.pdf` | 448,407 | `7fe3abfa2824575002be0a55534fdf12cb762be5b126edcb2375235827059b1d` |
| `singleton_sections_digit_sets_v1.tex` | 53,428 | `f6b404b11c67bc23b485aba504562b06244662f35c61e25a1d14c001bea1cbd0` |
| `singleton_sections_digit_sets_v1_source.zip` | 19,680 | `fe4a4f061d43800e7dddd55cf363a72275cf5e907549fcb05f485d7e2ec7c4ca` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `772c6f71be6d807f0e0895ba4eb91f9a11246b436f932166c1425e4cf79b2ad7`) at **`2026-12-29 10:56:02 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `singleton_sections_digit_sets_v1.pdf.tsr` certifies `singleton_sections_digit_sets_v1.pdf` (SHA-256 `7fe3abfa2824575002be0a55534fdf12cb762be5b126edcb2375235827059b1d`) at **`2026-12-29 10:56:02 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `772c6f71be6d807f0e0895ba4eb91f9a11246b436f932166c1425e4cf79b2ad7`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:56 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `singleton_sections_digit_sets_v1.pdf.ots` certifies `singleton_sections_digit_sets_v1.pdf` (SHA-256 `7fe3abfa2824575002be0a55534fdf12cb762be5b126edcb2375235827059b1d`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:56 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25748402
- **GitHub:** https://github.com/david44hello/paper_singleton_sections_digit_sets/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25748402`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_singleton_sections_digit_sets/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_singleton_sections_digit_sets`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_singleton_sections_digit_sets (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `singleton_sections_digit_sets_v1.pdf` and `singleton_sections_digit_sets_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
