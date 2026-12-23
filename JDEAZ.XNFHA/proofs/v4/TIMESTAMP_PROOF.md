# Cryptographic Timestamp Proof — paper_exotic-cp2-negative-yamabe (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_exotic-cp2-negative-yamabe (v4)`
- **Proof Package Generated:** `2026-12-23 02:57:20 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1e09c11c8d6bd09bfa16b2710a60d4eb2b242a5c80b156f8b7c195dce21cb183`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 02:57:14 UTC** (signed by DigiCert, serial `0x3BEEB1687DC2273A7CD88986C425D1F0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 02:57 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `exotic_cp2_negative_yamabe_v4_frozen.pdf` | 893,914 | `df0fab8c88c54241a259bacfddc0d6e2f5f6f36c458096b9dfaa6e731c70010a` |
| `exotic_cp2_negative_yamabe_v4.tex` | 131,588 | `accfac369d362d3b789c8af6fb5836a5bc797b53c6b147277ac941add177f921` |
| `exotic_cp2_negative_yamabe_v4_source.zip` | 41,484 | `c0e35062f9042245f99de6c2429b2bddbdc96b8e0d022f40b2868a125b5e1ad2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1e09c11c8d6bd09bfa16b2710a60d4eb2b242a5c80b156f8b7c195dce21cb183`) at **`2026-12-23 02:57:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `exotic_cp2_negative_yamabe_v4_frozen.pdf.tsr` certifies `exotic_cp2_negative_yamabe_v4_frozen.pdf` (SHA-256 `df0fab8c88c54241a259bacfddc0d6e2f5f6f36c458096b9dfaa6e731c70010a`) at **`2026-12-23 02:57:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1e09c11c8d6bd09bfa16b2710a60d4eb2b242a5c80b156f8b7c195dce21cb183`) — **Pending Bitcoin confirmation — submitted 2026-12-23 02:57 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `exotic_cp2_negative_yamabe_v4_frozen.pdf.ots` certifies `exotic_cp2_negative_yamabe_v4_frozen.pdf` (SHA-256 `df0fab8c88c54241a259bacfddc0d6e2f5f6f36c458096b9dfaa6e731c70010a`) — **Pending Bitcoin confirmation — submitted 2026-12-23 02:57 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25452020
- **GitHub:** https://github.com/david44hello/paper_exotic-cp2-negative-yamabe/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25452020`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_exotic-cp2-negative-yamabe/tree/v4`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_exotic-cp2-negative-yamabe`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `exotic_cp2_negative_yamabe_v4_frozen.pdf` and `exotic_cp2_negative_yamabe_v4_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
