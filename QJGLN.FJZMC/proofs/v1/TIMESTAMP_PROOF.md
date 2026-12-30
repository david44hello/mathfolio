# Cryptographic Timestamp Proof — paper_predictable_signs_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_predictable_signs_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-30 22:45:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5f069e063c89e9d20000bc60d3cb2143ab817254a5f9aad826174c61f327a402`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 22:45:07 UTC** (signed by DigiCert, serial `0xE9F9441308097C403363A9445106C11D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 22:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `predictable_signs_ergodic_averages_v1.pdf` | 1,240,632 | `523d85ebd3604d3c7650a3aa78f059809bc218a1918e73f8fc04d4e793f05c8c` |
| `predictable_signs_ergodic_averages_v1.tex` | 535,485 | `0cdb0a692abd3d248a35ef0c4e591a23601972fb388e39298b64e37f88c809c6` |
| `predictable_signs_ergodic_averages_v1_source.zip` | 178,053 | `a2d74c095da048e817681837d69ceb1b40d527550ba4ec032e12824ba5a92ccd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5f069e063c89e9d20000bc60d3cb2143ab817254a5f9aad826174c61f327a402`) at **`2026-12-30 22:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `predictable_signs_ergodic_averages_v1.pdf.tsr` certifies `predictable_signs_ergodic_averages_v1.pdf` (SHA-256 `523d85ebd3604d3c7650a3aa78f059809bc218a1918e73f8fc04d4e793f05c8c`) at **`2026-12-30 22:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5f069e063c89e9d20000bc60d3cb2143ab817254a5f9aad826174c61f327a402`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `predictable_signs_ergodic_averages_v1.pdf.ots` certifies `predictable_signs_ergodic_averages_v1.pdf` (SHA-256 `523d85ebd3604d3c7650a3aa78f059809bc218a1918e73f8fc04d4e793f05c8c`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25810892
- **GitHub:** https://github.com/david44hello/paper_predictable_signs_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25810892`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_predictable_signs_ergodic_averages/tree/v1`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_predictable_signs_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_predictable_signs_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `predictable_signs_ergodic_averages_v1.pdf` and `predictable_signs_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
