# Cryptographic Timestamp Proof — paper_viscoplastic_yield_law (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_viscoplastic_yield_law (v1)`
- **Proof Package Generated:** `2026-12-27 13:55:52 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b569fac339c237104059ae1d5f25d13718f212e540d2794ccf2507f151f21666`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 13:55:46 UTC** (signed by DigiCert, serial `0xA7D5C79641AF8DD2C62553A831A520D2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 13:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `viscoplastic_yield_law_v1.pdf` | 1,003,261 | `53176d1d053aef379cd0f25d409958d0077260d08635db9cc42c85a24742ef84` |
| `viscoplastic_yield_law_v1.tex` | 212,792 | `46a6f3ed28cc4b0b3d6811b57b60dbc99bd949a617712cb559acadc5a815b5fb` |
| `viscoplastic_yield_law_v1_source.zip` | 193,603 | `63a4b9d1f9d0cce23e4b59b3b8bebaeb9db8945303714c04f4dfb4b1c3345c5e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b569fac339c237104059ae1d5f25d13718f212e540d2794ccf2507f151f21666`) at **`2026-12-27 13:55:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `viscoplastic_yield_law_v1.pdf.tsr` certifies `viscoplastic_yield_law_v1.pdf` (SHA-256 `53176d1d053aef379cd0f25d409958d0077260d08635db9cc42c85a24742ef84`) at **`2026-12-27 13:55:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b569fac339c237104059ae1d5f25d13718f212e540d2794ccf2507f151f21666`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `viscoplastic_yield_law_v1.pdf.ots` certifies `viscoplastic_yield_law_v1.pdf` (SHA-256 `53176d1d053aef379cd0f25d409958d0077260d08635db9cc42c85a24742ef84`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25688161
- **GitHub:** https://github.com/david44hello/paper_viscoplastic_yield_law/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25688161`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_viscoplastic_yield_law/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_viscoplastic_yield_law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_viscoplastic_yield_law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `viscoplastic_yield_law_v1.pdf` and `viscoplastic_yield_law_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
