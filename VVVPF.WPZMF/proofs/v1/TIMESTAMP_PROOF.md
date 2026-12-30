# Cryptographic Timestamp Proof — paper_thomson_coordination_defects (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_thomson_coordination_defects (v1)`
- **Proof Package Generated:** `2026-12-30 01:28:18 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `00ee25a63e0b40e017737ca4580dd1c877f2240d2940db41123b83b1289cc35e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 01:28:12 UTC** (signed by DigiCert, serial `0xBE5E17CB3A832831912070AD435F63CC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 01:28 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `thomson_coordination_defects_v1.pdf` | 481,891 | `9587777fefc2721ba38e474d4840507e575795aebe044ce0033f560c6cf51fdd` |
| `thomson_coordination_defects_v1.tex` | 46,453 | `2abcc42231dcf976e7f65dd360d9cda4ca30d764593fe11f03f4aade3dfe6760` |
| `thomson_coordination_defects_v1_source.zip` | 15,445 | `86a5c10eb653bfef23335781af170b12f2090ce8ace9701fe8164d0c206f8cbd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `00ee25a63e0b40e017737ca4580dd1c877f2240d2940db41123b83b1289cc35e`) at **`2026-12-30 01:28:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `thomson_coordination_defects_v1.pdf.tsr` certifies `thomson_coordination_defects_v1.pdf` (SHA-256 `9587777fefc2721ba38e474d4840507e575795aebe044ce0033f560c6cf51fdd`) at **`2026-12-30 01:28:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `00ee25a63e0b40e017737ca4580dd1c877f2240d2940db41123b83b1289cc35e`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:28 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `thomson_coordination_defects_v1.pdf.ots` certifies `thomson_coordination_defects_v1.pdf` (SHA-256 `9587777fefc2721ba38e474d4840507e575795aebe044ce0033f560c6cf51fdd`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:28 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771743
- **GitHub:** https://github.com/david44hello/paper_thomson_coordination_defects/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771743`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_thomson_coordination_defects/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_thomson_coordination_defects`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `thomson_coordination_defects_v1.pdf` and `thomson_coordination_defects_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
