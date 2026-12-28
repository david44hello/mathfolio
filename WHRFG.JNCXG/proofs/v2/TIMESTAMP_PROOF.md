# Cryptographic Timestamp Proof — paper_singleton_sections_affine_planes (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_singleton_sections_affine_planes (v2)`
- **Proof Package Generated:** `2026-12-28 13:12:20 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d5410dafddf09a572dbf1caec8aceee8b4d2e87dd50fb855e6e2fe29b71a203e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 13:12:14 UTC** (signed by DigiCert, serial `0x1DF6CA1C95AB115ECF8E9CDC9E964052`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 13:12 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `singleton_sections_affine_planes_v2.pdf` | 599,065 | `3d8b63eee37e074a0e830245e6d2f83992bffcc14093c85d5faf20a3e24b82be` |
| `singleton_sections_affine_planes_v2.tex` | 113,736 | `1e5b825839c350934a8ed0b2f2e8c284079b09b5252549b0866da5ddb41ab987` |
| `singleton_sections_affine_planes_v2_source.zip` | 37,876 | `300b3a521faab78075d3808124a096f8c21bc723ff321f8150abe5b5c6d6d29d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d5410dafddf09a572dbf1caec8aceee8b4d2e87dd50fb855e6e2fe29b71a203e`) at **`2026-12-28 13:12:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `singleton_sections_affine_planes_v2.pdf.tsr` certifies `singleton_sections_affine_planes_v2.pdf` (SHA-256 `3d8b63eee37e074a0e830245e6d2f83992bffcc14093c85d5faf20a3e24b82be`) at **`2026-12-28 13:12:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d5410dafddf09a572dbf1caec8aceee8b4d2e87dd50fb855e6e2fe29b71a203e`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:12 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `singleton_sections_affine_planes_v2.pdf.ots` certifies `singleton_sections_affine_planes_v2.pdf` (SHA-256 `3d8b63eee37e074a0e830245e6d2f83992bffcc14093c85d5faf20a3e24b82be`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:12 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25714198
- **GitHub:** https://github.com/david44hello/paper_singleton_sections_affine_planes/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25714198`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_singleton_sections_affine_planes/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_singleton_sections_affine_planes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_singleton_sections_affine_planes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `singleton_sections_affine_planes_v2.pdf` and `singleton_sections_affine_planes_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
