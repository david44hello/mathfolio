# Cryptographic Timestamp Proof — paper_radiation_reaction_five_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_radiation_reaction_five_laws (v1)`
- **Proof Package Generated:** `2026-12-29 09:20:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `81e65de552b508fe3a6f7ba5fc01eee683e5a9bdc8281739f7d2e5d03555828c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:20:29 UTC** (signed by DigiCert, serial `0x8B2C172E4D41747926CF049514EEB202`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `radiation_reaction_five_laws_v1.pdf` | 835,701 | `d4151d9e8661b81fc28b0ae39b9584094a10869a9920686f75cae0f94b7f053c` |
| `radiation_reaction_five_laws_v1.tex` | 156,242 | `8598d9ea24cbf62059540bcfba3f86b2dde5952261075f1d72be902d58af8baf` |
| `radiation_reaction_five_laws_v1_source.zip` | 182,967 | `14cff0a093edaf132e8fdc5d5fbabd3c239f4f9992a8518c0a01fd9a7e8c217a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `81e65de552b508fe3a6f7ba5fc01eee683e5a9bdc8281739f7d2e5d03555828c`) at **`2026-12-29 09:20:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `radiation_reaction_five_laws_v1.pdf.tsr` certifies `radiation_reaction_five_laws_v1.pdf` (SHA-256 `d4151d9e8661b81fc28b0ae39b9584094a10869a9920686f75cae0f94b7f053c`) at **`2026-12-29 09:20:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `81e65de552b508fe3a6f7ba5fc01eee683e5a9bdc8281739f7d2e5d03555828c`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `radiation_reaction_five_laws_v1.pdf.ots` certifies `radiation_reaction_five_laws_v1.pdf` (SHA-256 `d4151d9e8661b81fc28b0ae39b9584094a10869a9920686f75cae0f94b7f053c`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25747070
- **GitHub:** https://github.com/david44hello/paper_radiation_reaction_five_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25747070`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_radiation_reaction_five_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_radiation_reaction_five_laws`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `radiation_reaction_five_laws_v1.pdf` and `radiation_reaction_five_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
