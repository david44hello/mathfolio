# Cryptographic Timestamp Proof — paper_bsd-rank-complex-real-multiplication (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_bsd-rank-complex-real-multiplication (v1)`
- **Proof Package Generated:** `2026-12-21 18:38:18 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3690b46fd31e8ce240bc8bcf11f195057cf2bf60f66d096376dc5a76cfdf4db5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-21 18:38:12 UTC** (signed by DigiCert, serial `0x7753351F15202EB162ED380314DAE132`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-21 18:38 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `bsd_rank_complex_real_multiplication_v1.pdf` | 822,018 | `64141fea5d53231731fbfe275e4fbdf5aa17f00168b47879653ccc1071fa9fdf` |
| `bsd_rank_complex_real_multiplication_v1.tex` | 253,100 | `934cef41873f90fc6c592433d8c1285fb4ea4ad9229e761ce9ddad3be7dbfeb4` |
| `bsd_rank_complex_real_multiplication_v1_source.zip` | 87,449 | `c3c69c876e66f5194a5b535d0da041409861932c364f0886d203f2676890801e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3690b46fd31e8ce240bc8bcf11f195057cf2bf60f66d096376dc5a76cfdf4db5`) at **`2026-12-21 18:38:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `bsd_rank_complex_real_multiplication_v1.pdf.tsr` certifies `bsd_rank_complex_real_multiplication_v1.pdf` (SHA-256 `64141fea5d53231731fbfe275e4fbdf5aa17f00168b47879653ccc1071fa9fdf`) at **`2026-12-21 18:38:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3690b46fd31e8ce240bc8bcf11f195057cf2bf60f66d096376dc5a76cfdf4db5`) — **Pending Bitcoin confirmation — submitted 2026-12-21 18:38 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `bsd_rank_complex_real_multiplication_v1.pdf.ots` certifies `bsd_rank_complex_real_multiplication_v1.pdf` (SHA-256 `64141fea5d53231731fbfe275e4fbdf5aa17f00168b47879653ccc1071fa9fdf`) — **Pending Bitcoin confirmation — submitted 2026-12-21 18:38 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25501472
- **GitHub:** https://github.com/david44hello/paper_bsd-rank-complex-real-multiplication/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25501472`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_bsd-rank-complex-real-multiplication/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_bsd-rank-complex-real-multiplication`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_bsd-rank-complex-real-multiplication (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `bsd_rank_complex_real_multiplication_v1.pdf` and `bsd_rank_complex_real_multiplication_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
