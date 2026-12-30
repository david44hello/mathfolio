# Cryptographic Timestamp Proof — paper_hilbert_expansion_every_order (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hilbert_expansion_every_order (v1)`
- **Proof Package Generated:** `2026-12-30 15:30:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `49a6b2f0f5f5b2b7524ee2c2f9c92c8998196957ee10ef6f1ad2e5325b0c63e1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 15:30:08 UTC** (signed by DigiCert, serial `0x71E86AE05D1BD0EFEA42D64ABE7FAF67`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 15:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hilbert_expansion_every_order_v1.pdf` | 597,567 | `6bc7b7462ed5f0e72bce3d2f7264bda855915cc4fc213de41dc83f2b261c64fe` |
| `hilbert_expansion_every_order_v1.tex` | 111,032 | `ce6fa8ef343347fc33c15cfdd77b78a1bd3cc9e505c585d65048c189211c9ca7` |
| `hilbert_expansion_every_order_v1_source.zip` | 33,056 | `4827c47c6981eb405cf4184a106d9e85e796bdfaa3d17918ff3d6ac426c66a5b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `49a6b2f0f5f5b2b7524ee2c2f9c92c8998196957ee10ef6f1ad2e5325b0c63e1`) at **`2026-12-30 15:30:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hilbert_expansion_every_order_v1.pdf.tsr` certifies `hilbert_expansion_every_order_v1.pdf` (SHA-256 `6bc7b7462ed5f0e72bce3d2f7264bda855915cc4fc213de41dc83f2b261c64fe`) at **`2026-12-30 15:30:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `49a6b2f0f5f5b2b7524ee2c2f9c92c8998196957ee10ef6f1ad2e5325b0c63e1`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hilbert_expansion_every_order_v1.pdf.ots` certifies `hilbert_expansion_every_order_v1.pdf` (SHA-256 `6bc7b7462ed5f0e72bce3d2f7264bda855915cc4fc213de41dc83f2b261c64fe`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25797174
- **GitHub:** https://github.com/david44hello/paper_hilbert_expansion_every_order/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25797174`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hilbert_expansion_every_order/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hilbert_expansion_every_order`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hilbert_expansion_every_order (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hilbert_expansion_every_order_v1.pdf` and `hilbert_expansion_every_order_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
