# Cryptographic Timestamp Proof — paper_cube_local_maximizer_isotropic_constant (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cube_local_maximizer_isotropic_constant (v3)`
- **Proof Package Generated:** `2026-12-29 10:51:07 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7afee14e72a386ce3116d67074e537fcdbe4424a997f6c76d7927b525488ca9c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 10:51:01 UTC** (signed by DigiCert, serial `0x72542C20172C4FD04255A9C4FD34F619`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 10:51 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cube_local_maximizer_isotropic_constant_v3.pdf` | 539,983 | `ee4a8fdf8a5102a3d65d84ba5d9859d82147d6caf58083d055ed0fb51e4b9be4` |
| `cube_local_maximizer_isotropic_constant_v3.tex` | 91,113 | `0c7fdfcfdb9450238ffa467d1daa7ab45b005d3b636ebd40162f636c9dfdaf21` |
| `cube_local_maximizer_isotropic_constant_v3_source.zip` | 31,504 | `343df53cd1359fef66b735d01d6cb60b1391de1ebc139801a70fd50f130398f7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7afee14e72a386ce3116d67074e537fcdbe4424a997f6c76d7927b525488ca9c`) at **`2026-12-29 10:51:01 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cube_local_maximizer_isotropic_constant_v3.pdf.tsr` certifies `cube_local_maximizer_isotropic_constant_v3.pdf` (SHA-256 `ee4a8fdf8a5102a3d65d84ba5d9859d82147d6caf58083d055ed0fb51e4b9be4`) at **`2026-12-29 10:51:01 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7afee14e72a386ce3116d67074e537fcdbe4424a997f6c76d7927b525488ca9c`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cube_local_maximizer_isotropic_constant_v3.pdf.ots` certifies `cube_local_maximizer_isotropic_constant_v3.pdf` (SHA-256 `ee4a8fdf8a5102a3d65d84ba5d9859d82147d6caf58083d055ed0fb51e4b9be4`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25748298
- **GitHub:** https://github.com/david44hello/paper_cube_local_maximizer_isotropic_constant/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25748298`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_cube_local_maximizer_isotropic_constant/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_cube_local_maximizer_isotropic_constant`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_cube_local_maximizer_isotropic_constant (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cube_local_maximizer_isotropic_constant_v3.pdf` and `cube_local_maximizer_isotropic_constant_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
