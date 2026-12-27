# Cryptographic Timestamp Proof — paper_bsd_rank_cm_equivariant (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_bsd_rank_cm_equivariant (v3)`
- **Proof Package Generated:** `2026-12-27 08:25:46 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f0d33ab1fc142a4b3575c896d3e2bc7fe20dcf1508eeec09e3d47dbd949be1df`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 08:25:40 UTC** (signed by DigiCert, serial `0x6EB4E1ECC363D93EBA0F63E6D5E9B901`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 08:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `bsd_rank_cm_equivariant_v3.pdf` | 610,945 | `f93cbe4085c34dd640f3e2c6a2cdb50ba8c491159a5fdda0ed150513cc0c4cdd` |
| `bsd_rank_cm_equivariant_v3.tex` | 96,181 | `9bbf225223e3f71c6384002638a10d8d76f712b81bab626777bcc74c573083f4` |
| `bsd_rank_cm_equivariant_v3_source.zip` | 82,718 | `5a49c5b46de00c792ce7ed02e4756961b27e51f60362944de5ea04c45f041567` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f0d33ab1fc142a4b3575c896d3e2bc7fe20dcf1508eeec09e3d47dbd949be1df`) at **`2026-12-27 08:25:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `bsd_rank_cm_equivariant_v3.pdf.tsr` certifies `bsd_rank_cm_equivariant_v3.pdf` (SHA-256 `f93cbe4085c34dd640f3e2c6a2cdb50ba8c491159a5fdda0ed150513cc0c4cdd`) at **`2026-12-27 08:25:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f0d33ab1fc142a4b3575c896d3e2bc7fe20dcf1508eeec09e3d47dbd949be1df`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `bsd_rank_cm_equivariant_v3.pdf.ots` certifies `bsd_rank_cm_equivariant_v3.pdf` (SHA-256 `f93cbe4085c34dd640f3e2c6a2cdb50ba8c491159a5fdda0ed150513cc0c4cdd`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25679265
- **GitHub:** https://github.com/david44hello/paper_bsd_rank_cm_equivariant/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25679265`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_bsd_rank_cm_equivariant/tree/v3`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_bsd_rank_cm_equivariant`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `bsd_rank_cm_equivariant_v3.pdf` and `bsd_rank_cm_equivariant_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
