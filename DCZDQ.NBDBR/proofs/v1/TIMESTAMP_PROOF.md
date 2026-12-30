# Cryptographic Timestamp Proof — paper_abi_rank_local_rings (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_abi_rank_local_rings (v1)`
- **Proof Package Generated:** `2026-12-30 01:18:20 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `794967d1203fa224e9981cdc9957680ce9e9f633631cb1a01c9ada0d180d3b0f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 01:18:14 UTC** (signed by DigiCert, serial `0xACB37E288DD70C4ECAFFDD624C9FFF69`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 01:18 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `abi_rank_local_rings_v1.pdf` | 409,322 | `5c397254139885235917622f86347f5ec29f66ca90f58e3a961c1e822b56329b` |
| `abi_rank_local_rings_v1.tex` | 31,692 | `4f6446c88bb38c15c841aa9dbb266156e182c18bb8195760c9e84fd56b46c96b` |
| `abi_rank_local_rings_v1_source.zip` | 11,701 | `83bcfcc643be32376a64894e4831b853c050d175bbf916c2a7e59fa3bc513696` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `794967d1203fa224e9981cdc9957680ce9e9f633631cb1a01c9ada0d180d3b0f`) at **`2026-12-30 01:18:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `abi_rank_local_rings_v1.pdf.tsr` certifies `abi_rank_local_rings_v1.pdf` (SHA-256 `5c397254139885235917622f86347f5ec29f66ca90f58e3a961c1e822b56329b`) at **`2026-12-30 01:18:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `794967d1203fa224e9981cdc9957680ce9e9f633631cb1a01c9ada0d180d3b0f`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `abi_rank_local_rings_v1.pdf.ots` certifies `abi_rank_local_rings_v1.pdf` (SHA-256 `5c397254139885235917622f86347f5ec29f66ca90f58e3a961c1e822b56329b`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771707
- **GitHub:** https://github.com/david44hello/paper_abi_rank_local_rings/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771707`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_abi_rank_local_rings/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_abi_rank_local_rings`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_abi_rank_local_rings (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `abi_rank_local_rings_v1.pdf` and `abi_rank_local_rings_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
