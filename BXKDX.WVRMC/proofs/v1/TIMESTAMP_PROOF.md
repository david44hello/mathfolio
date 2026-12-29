# Cryptographic Timestamp Proof — paper_multiferroic_coupling_ceiling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_multiferroic_coupling_ceiling (v1)`
- **Proof Package Generated:** `2026-12-29 17:57:11 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a5279425b57f20dafb949511dcd50edb13f23d29b7b96f8ab8e911231bf9214f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 17:57:05 UTC** (signed by DigiCert, serial `0x3010C17F2B53A35B737DE4A5022C987B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 17:57 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `multiferroic_coupling_ceiling_v1.pdf` | 1,000,629 | `51ed45f925316047acf59d568bf94457e75671b9411dcef91d2a10baacb96265` |
| `multiferroic_coupling_ceiling_v1.tex` | 253,125 | `5d4762859138b1cfc07dbf461125f9a3590ec9173cce5c0ea2d4f90363013677` |
| `multiferroic_coupling_ceiling_v1_source.zip` | 327,224 | `4b360eba97b60f4a6995d661684746018cec8a652d6c6561557ba2b3e1d9da81` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a5279425b57f20dafb949511dcd50edb13f23d29b7b96f8ab8e911231bf9214f`) at **`2026-12-29 17:57:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `multiferroic_coupling_ceiling_v1.pdf.tsr` certifies `multiferroic_coupling_ceiling_v1.pdf` (SHA-256 `51ed45f925316047acf59d568bf94457e75671b9411dcef91d2a10baacb96265`) at **`2026-12-29 17:57:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a5279425b57f20dafb949511dcd50edb13f23d29b7b96f8ab8e911231bf9214f`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:57 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `multiferroic_coupling_ceiling_v1.pdf.ots` certifies `multiferroic_coupling_ceiling_v1.pdf` (SHA-256 `51ed45f925316047acf59d568bf94457e75671b9411dcef91d2a10baacb96265`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:57 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25763695
- **GitHub:** https://github.com/david44hello/paper_multiferroic_coupling_ceiling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25763695`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_multiferroic_coupling_ceiling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_multiferroic_coupling_ceiling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_multiferroic_coupling_ceiling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `multiferroic_coupling_ceiling_v1.pdf` and `multiferroic_coupling_ceiling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
