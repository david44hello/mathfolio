# Cryptographic Timestamp Proof — paper_reduced_baum_connes_rank2_wall_5manifolds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_reduced_baum_connes_rank2_wall_5manifolds (v1)`
- **Proof Package Generated:** `2026-12-29 17:30:57 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3e72daf24eff5b4a6f09185dc80c15c99d00fb1a0ca0dd2443eff5b04621016d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 17:30:51 UTC** (signed by DigiCert, serial `0x6B4EEF4E32E7B72223F8F3403D78168E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 17:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `reduced_baum_connes_rank2_wall_5manifolds_v1.pdf` | 750,920 | `9cf67762204b01795dd68e95797b97635eab5a2185660c30f38679f25bdb29aa` |
| `reduced_baum_connes_rank2_wall_5manifolds_v1.tex` | 160,697 | `f09e0f9b65a4d4f9c3f58daf28aaadc124b46cc6988fe727dab51dbd565b756a` |
| `reduced_baum_connes_rank2_wall_5manifolds_v1_source.zip` | 49,823 | `038743966702ad85998b1ce95c0bb5ce8e453eb1eebd5df12840608e6583e35d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3e72daf24eff5b4a6f09185dc80c15c99d00fb1a0ca0dd2443eff5b04621016d`) at **`2026-12-29 17:30:51 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `reduced_baum_connes_rank2_wall_5manifolds_v1.pdf.tsr` certifies `reduced_baum_connes_rank2_wall_5manifolds_v1.pdf` (SHA-256 `9cf67762204b01795dd68e95797b97635eab5a2185660c30f38679f25bdb29aa`) at **`2026-12-29 17:30:51 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3e72daf24eff5b4a6f09185dc80c15c99d00fb1a0ca0dd2443eff5b04621016d`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `reduced_baum_connes_rank2_wall_5manifolds_v1.pdf.ots` certifies `reduced_baum_connes_rank2_wall_5manifolds_v1.pdf` (SHA-256 `9cf67762204b01795dd68e95797b97635eab5a2185660c30f38679f25bdb29aa`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25762883
- **GitHub:** https://github.com/david44hello/paper_reduced_baum_connes_rank2_wall_5manifolds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25762883`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_reduced_baum_connes_rank2_wall_5manifolds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_reduced_baum_connes_rank2_wall_5manifolds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_reduced_baum_connes_rank2_wall_5manifolds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `reduced_baum_connes_rank2_wall_5manifolds_v1.pdf` and `reduced_baum_connes_rank2_wall_5manifolds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
