# Cryptographic Timestamp Proof — paper_cube_local_maximizer_isotropic_constant (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cube_local_maximizer_isotropic_constant (v1)`
- **Proof Package Generated:** `2026-12-26 23:55:22 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `df0b867a47260c6d5a4835d58928b84fd0d11b72f1ed1e64f1b31c0208b27c72`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 23:55:20 UTC** (signed by DigiCert, serial `0x8AA5DD0445BC1DA9F2A9EBB745ABB2CC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 23:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cube_local_maximizer_isotropic_constant_v1.pdf` | 468,533 | `39ca1b98e4dd01c3f204f731fdbc925d14d93c4c8ebc17823724f70b6b52090b` |
| `cube_local_maximizer_isotropic_constant_v1.tex` | 61,581 | `e31cd5deb42400b490d8f86a035ea51eba8b2d561675d929428a8f02be4f7e65` |
| `cube_local_maximizer_isotropic_constant_v1_source.zip` | 22,813 | `2dbf9851f2ecebfa31fa60f25619327c627cdf0356ad59d908962b1a8c29268a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `df0b867a47260c6d5a4835d58928b84fd0d11b72f1ed1e64f1b31c0208b27c72`) at **`2026-12-26 23:55:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cube_local_maximizer_isotropic_constant_v1.pdf.tsr` certifies `cube_local_maximizer_isotropic_constant_v1.pdf` (SHA-256 `39ca1b98e4dd01c3f204f731fdbc925d14d93c4c8ebc17823724f70b6b52090b`) at **`2026-12-26 23:55:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `df0b867a47260c6d5a4835d58928b84fd0d11b72f1ed1e64f1b31c0208b27c72`) — **Pending Bitcoin confirmation — submitted 2026-12-26 23:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cube_local_maximizer_isotropic_constant_v1.pdf.ots` certifies `cube_local_maximizer_isotropic_constant_v1.pdf` (SHA-256 `39ca1b98e4dd01c3f204f731fdbc925d14d93c4c8ebc17823724f70b6b52090b`) — **Pending Bitcoin confirmation — submitted 2026-12-26 23:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25671062
- **GitHub:** https://github.com/david44hello/paper_cube_local_maximizer_isotropic_constant/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25671062`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_cube_local_maximizer_isotropic_constant/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_cube_local_maximizer_isotropic_constant`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cube_local_maximizer_isotropic_constant_v1.pdf` and `cube_local_maximizer_isotropic_constant_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
