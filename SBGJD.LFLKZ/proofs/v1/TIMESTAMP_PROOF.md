# Cryptographic Timestamp Proof — paper_isotropic_log_concave_projection_entropy (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_isotropic_log_concave_projection_entropy (v1)`
- **Proof Package Generated:** `2026-12-27 11:00:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9a64ff3afade9e0d75265f9a55365ccf20071a3d4f3b5ee0cd677bfbfac5d931`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 11:00:29 UTC** (signed by DigiCert, serial `0xF665647E5F195907A8784899260D6015`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 11:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `isotropic_log_concave_projection_entropy_v1.pdf` | 491,249 | `3a3d92fa5e66d3426703e455194061826abe40e22d7a890b5ac309a9310ab621` |
| `isotropic_log_concave_projection_entropy_v1.tex` | 70,788 | `f4ec2d0d3efcf9d45c9713d6ce776ae0696b42e6414fbd83b7e38a694698a33d` |
| `isotropic_log_concave_projection_entropy_v1_source.zip` | 26,156 | `ba8bbfb98a3644f7ada84338957447f3d1158af77422fe769e54b1d914de59f0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9a64ff3afade9e0d75265f9a55365ccf20071a3d4f3b5ee0cd677bfbfac5d931`) at **`2026-12-27 11:00:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `isotropic_log_concave_projection_entropy_v1.pdf.tsr` certifies `isotropic_log_concave_projection_entropy_v1.pdf` (SHA-256 `3a3d92fa5e66d3426703e455194061826abe40e22d7a890b5ac309a9310ab621`) at **`2026-12-27 11:00:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9a64ff3afade9e0d75265f9a55365ccf20071a3d4f3b5ee0cd677bfbfac5d931`) — **Pending Bitcoin confirmation — submitted 2026-12-27 11:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `isotropic_log_concave_projection_entropy_v1.pdf.ots` certifies `isotropic_log_concave_projection_entropy_v1.pdf` (SHA-256 `3a3d92fa5e66d3426703e455194061826abe40e22d7a890b5ac309a9310ab621`) — **Pending Bitcoin confirmation — submitted 2026-12-27 11:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25681778
- **GitHub:** https://github.com/david44hello/paper_isotropic_log_concave_projection_entropy/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25681778`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_isotropic_log_concave_projection_entropy/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_isotropic_log_concave_projection_entropy`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_isotropic_log_concave_projection_entropy (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `isotropic_log_concave_projection_entropy_v1.pdf` and `isotropic_log_concave_projection_entropy_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
