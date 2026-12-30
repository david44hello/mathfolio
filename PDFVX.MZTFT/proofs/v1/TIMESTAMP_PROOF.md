# Cryptographic Timestamp Proof — paper_d4_orthogonal_fiber_optimality (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_d4_orthogonal_fiber_optimality (v1)`
- **Proof Package Generated:** `2026-12-30 10:25:32 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `791ce5565b02461630e55fff54aedb8640f6090755d0401e4c9de933645baaac`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 10:25:26 UTC** (signed by DigiCert, serial `0xB44CAFE7C5ACD563AE57B9798A9A9E20`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 10:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `d4_orthogonal_fiber_optimality_v1.pdf` | 480,936 | `0eae033ef5d01b881c11ea6f094c619cc2f055b8293f90c7a31488734a08816e` |
| `d4_orthogonal_fiber_optimality_v1.tex` | 64,287 | `a083c31af287cffb5145157741a44b6f3b9e2f45ef3a96874a25f1288a7444fe` |
| `d4_orthogonal_fiber_optimality_v1_source.zip` | 19,801 | `396f54a60c514bd85b9dcde6202b54f944f1546108be7eec09ba45db6e0f3c12` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `791ce5565b02461630e55fff54aedb8640f6090755d0401e4c9de933645baaac`) at **`2026-12-30 10:25:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `d4_orthogonal_fiber_optimality_v1.pdf.tsr` certifies `d4_orthogonal_fiber_optimality_v1.pdf` (SHA-256 `0eae033ef5d01b881c11ea6f094c619cc2f055b8293f90c7a31488734a08816e`) at **`2026-12-30 10:25:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `791ce5565b02461630e55fff54aedb8640f6090755d0401e4c9de933645baaac`) — **Pending Bitcoin confirmation — submitted 2026-12-30 10:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `d4_orthogonal_fiber_optimality_v1.pdf.ots` certifies `d4_orthogonal_fiber_optimality_v1.pdf` (SHA-256 `0eae033ef5d01b881c11ea6f094c619cc2f055b8293f90c7a31488734a08816e`) — **Pending Bitcoin confirmation — submitted 2026-12-30 10:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25787248
- **GitHub:** https://github.com/david44hello/paper_d4_orthogonal_fiber_optimality/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25787248`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_d4_orthogonal_fiber_optimality/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_d4_orthogonal_fiber_optimality`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_d4_orthogonal_fiber_optimality (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `d4_orthogonal_fiber_optimality_v1.pdf` and `d4_orthogonal_fiber_optimality_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
