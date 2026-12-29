# Cryptographic Timestamp Proof — paper_multiple_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_multiple_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-29 05:00:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c6fa3b25e9f24f1e78d60d2831bdc3a1a457a9aa37571756c4dd2046dab968ab`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 05:00:24 UTC** (signed by DigiCert, serial `0x17E19CC0FA2595844F1766B26FAA1059`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 05:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `multiple_ergodic_averages_v1.pdf` | 443,267 | `ed649b63c9bb50479cac72e4e83fdafface2d493d66d4d97f4895b99c740b53b` |
| `multiple_ergodic_averages_v1.tex` | 28,433 | `0e9804ae87901ce23fdb061b4769c103bad68edb353ceac162a49b5144be1f8d` |
| `multiple_ergodic_averages_v1_source.zip` | 11,048 | `a3c40f3685369a13bcd04c7c94222285ea5cff38ea5bc40e9dd0a46eaf5a031a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c6fa3b25e9f24f1e78d60d2831bdc3a1a457a9aa37571756c4dd2046dab968ab`) at **`2026-12-29 05:00:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `multiple_ergodic_averages_v1.pdf.tsr` certifies `multiple_ergodic_averages_v1.pdf` (SHA-256 `ed649b63c9bb50479cac72e4e83fdafface2d493d66d4d97f4895b99c740b53b`) at **`2026-12-29 05:00:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c6fa3b25e9f24f1e78d60d2831bdc3a1a457a9aa37571756c4dd2046dab968ab`) — **Pending Bitcoin confirmation — submitted 2026-12-29 05:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `multiple_ergodic_averages_v1.pdf.ots` certifies `multiple_ergodic_averages_v1.pdf` (SHA-256 `ed649b63c9bb50479cac72e4e83fdafface2d493d66d4d97f4895b99c740b53b`) — **Pending Bitcoin confirmation — submitted 2026-12-29 05:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25738766
- **GitHub:** https://github.com/david44hello/paper_multiple_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25738766`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_multiple_ergodic_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_multiple_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_multiple_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `multiple_ergodic_averages_v1.pdf` and `multiple_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
