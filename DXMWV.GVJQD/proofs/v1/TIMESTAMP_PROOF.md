# Cryptographic Timestamp Proof — paper_heat_kernel_decay_quasi_isometry (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_heat_kernel_decay_quasi_isometry (v1)`
- **Proof Package Generated:** `2026-12-29 13:36:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `91d9c1e23d5839f12c8e0b78f24979ece989eb0eb1728b6098747ca036314e77`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 13:36:23 UTC** (signed by DigiCert, serial `0xDB7CFD87DB129A028042A0BA1699AA29`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 13:36 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `heat_kernel_decay_quasi_isometry_v1.pdf` | 492,970 | `b14f0e68f171c28b937e2f43c84bcd3217d795a3d633d9c0aab267674885f2ba` |
| `heat_kernel_decay_quasi_isometry_v1.tex` | 70,712 | `488c2bebb8faac345f196f34f9378cc8efa6754b4aad0db7be33630c64536cc0` |
| `heat_kernel_decay_quasi_isometry_v1_source.zip` | 24,478 | `6d82cccfdc09014e5813ff1c93341c2d57590002d9eb7fc721b3b64495d39675` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `91d9c1e23d5839f12c8e0b78f24979ece989eb0eb1728b6098747ca036314e77`) at **`2026-12-29 13:36:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `heat_kernel_decay_quasi_isometry_v1.pdf.tsr` certifies `heat_kernel_decay_quasi_isometry_v1.pdf` (SHA-256 `b14f0e68f171c28b937e2f43c84bcd3217d795a3d633d9c0aab267674885f2ba`) at **`2026-12-29 13:36:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `91d9c1e23d5839f12c8e0b78f24979ece989eb0eb1728b6098747ca036314e77`) — **Pending Bitcoin confirmation — submitted 2026-12-29 13:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `heat_kernel_decay_quasi_isometry_v1.pdf.ots` certifies `heat_kernel_decay_quasi_isometry_v1.pdf` (SHA-256 `b14f0e68f171c28b937e2f43c84bcd3217d795a3d633d9c0aab267674885f2ba`) — **Pending Bitcoin confirmation — submitted 2026-12-29 13:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25755727
- **GitHub:** https://github.com/david44hello/paper_heat_kernel_decay_quasi_isometry/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25755727`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_heat_kernel_decay_quasi_isometry/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_heat_kernel_decay_quasi_isometry`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_heat_kernel_decay_quasi_isometry (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `heat_kernel_decay_quasi_isometry_v1.pdf` and `heat_kernel_decay_quasi_isometry_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
