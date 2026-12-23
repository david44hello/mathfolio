# Cryptographic Timestamp Proof — paper_real-exponential-field-semialgebraic-integrals-periods-decidable (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_real-exponential-field-semialgebraic-integrals-periods-decidable (v4)`
- **Proof Package Generated:** `2026-12-23 11:46:16 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f4772b07804a69b0a8a2eabae3ce2eddc1c72557b049589330aa09c6a7092848`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 11:46:15 UTC** (signed by DigiCert, serial `0x116D17BF7CAEEDF32845CFCA98294ADD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 11:46 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `real_exponential_field_semialgebraic_integrals_periods_decidable_v4_frozen.pdf` | 982,104 | `656fd4182801aacfe54c16951aa8a418d3474e94eeb59160eadaf1f78204cbc0` |
| `real_exponential_field_semialgebraic_integrals_periods_decidable_v4.tex` | 233,213 | `c6d859fdbb6dee1adeaedf51399a89881ea4a0d8e68c46717214a66c8c740191` |
| `real_exponential_field_semialgebraic_integrals_periods_decidable_v4_source.zip` | 70,092 | `85a0fd7df5942473b2c19200235f7beaf36bff74ab9c9a10efef709851ac9cb9` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f4772b07804a69b0a8a2eabae3ce2eddc1c72557b049589330aa09c6a7092848`) at **`2026-12-23 11:46:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `real_exponential_field_semialgebraic_integrals_periods_decidable_v4_frozen.pdf.tsr` certifies `real_exponential_field_semialgebraic_integrals_periods_decidable_v4_frozen.pdf` (SHA-256 `656fd4182801aacfe54c16951aa8a418d3474e94eeb59160eadaf1f78204cbc0`) at **`2026-12-23 11:46:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f4772b07804a69b0a8a2eabae3ce2eddc1c72557b049589330aa09c6a7092848`) — **Pending Bitcoin confirmation — submitted 2026-12-23 11:46 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `real_exponential_field_semialgebraic_integrals_periods_decidable_v4_frozen.pdf.ots` certifies `real_exponential_field_semialgebraic_integrals_periods_decidable_v4_frozen.pdf` (SHA-256 `656fd4182801aacfe54c16951aa8a418d3474e94eeb59160eadaf1f78204cbc0`) — **Pending Bitcoin confirmation — submitted 2026-12-23 11:46 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25563775
- **GitHub:** https://github.com/david44hello/paper_real-exponential-field-semialgebraic-integrals-periods-decidable/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25563775`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_real-exponential-field-semialgebraic-integrals-periods-decidable/tree/v4`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_real-exponential-field-semialgebraic-integrals-periods-decidable`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `real_exponential_field_semialgebraic_integrals_periods_decidable_v4_frozen.pdf` and `real_exponential_field_semialgebraic_integrals_periods_decidable_v4_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
