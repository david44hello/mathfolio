# Cryptographic Timestamp Proof — paper_hubbard-model-one-nearly-round-drop (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-one-nearly-round-drop (v1)`
- **Proof Package Generated:** `2026-12-24 13:20:24 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ea1a0677e7ea6f301942ec57b5bb1d6cca316b10406675e6b54c7b35c6b39a4a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 13:20:18 UTC** (signed by DigiCert, serial `0xE281F887B9136FD366BC50EF8F17DD35`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 13:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_one_nearly_round_drop_v1.pdf` | 648,006 | `2cde3e45517a585f07737ccce93bc9034d2a1e53c8f1c6587f3f00f7c0dc17c6` |
| `hubbard_model_one_nearly_round_drop_v1.tex` | 144,894 | `69c716d254e803db2b9d54030089ea4e80ad99f902c53b267c46b61a5d189280` |
| `hubbard_model_one_nearly_round_drop_v1_source.zip` | 44,676 | `f771a00709119f854c2210ec95750aa7aa0e8e0c83878333a163110df2f296de` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ea1a0677e7ea6f301942ec57b5bb1d6cca316b10406675e6b54c7b35c6b39a4a`) at **`2026-12-24 13:20:18 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_one_nearly_round_drop_v1.pdf.tsr` certifies `hubbard_model_one_nearly_round_drop_v1.pdf` (SHA-256 `2cde3e45517a585f07737ccce93bc9034d2a1e53c8f1c6587f3f00f7c0dc17c6`) at **`2026-12-24 13:20:18 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ea1a0677e7ea6f301942ec57b5bb1d6cca316b10406675e6b54c7b35c6b39a4a`) — **Pending Bitcoin confirmation — submitted 2026-12-24 13:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_one_nearly_round_drop_v1.pdf.ots` certifies `hubbard_model_one_nearly_round_drop_v1.pdf` (SHA-256 `2cde3e45517a585f07737ccce93bc9034d2a1e53c8f1c6587f3f00f7c0dc17c6`) — **Pending Bitcoin confirmation — submitted 2026-12-24 13:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25601416
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-one-nearly-round-drop/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25601416`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-one-nearly-round-drop/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-one-nearly-round-drop`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-one-nearly-round-drop (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_one_nearly_round_drop_v1.pdf` and `hubbard_model_one_nearly_round_drop_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
