# Cryptographic Timestamp Proof — paper_mild_mixing_relative_products (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_mild_mixing_relative_products (v1)`
- **Proof Package Generated:** `2026-12-30 02:08:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `75c42049e01ce328b28c59662c52dc9ec117d7f3b8aa9d21fde22585873471c9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 02:08:07 UTC** (signed by DigiCert, serial `0x3D9CD091A2AC5EF42D4DDB8EA9165D2B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 02:08 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `mild_mixing_relative_products_v1.pdf` | 353,467 | `e44d83415cd32da0f2b24d3ba50432f0499a7df76bcf80ff21af957af926376c` |
| `mild_mixing_relative_products_v1.tex` | 26,502 | `269102576d74dbce85c0703f74d4a6109d5d57546adccb1c9741e45596a78905` |
| `mild_mixing_relative_products_v1_source.zip` | 9,368 | `bd0ff8cda48b096cc373c48413a3cacbe27e0f18b3f3bc8a457f406ac31171f9` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `75c42049e01ce328b28c59662c52dc9ec117d7f3b8aa9d21fde22585873471c9`) at **`2026-12-30 02:08:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `mild_mixing_relative_products_v1.pdf.tsr` certifies `mild_mixing_relative_products_v1.pdf` (SHA-256 `e44d83415cd32da0f2b24d3ba50432f0499a7df76bcf80ff21af957af926376c`) at **`2026-12-30 02:08:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `75c42049e01ce328b28c59662c52dc9ec117d7f3b8aa9d21fde22585873471c9`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:08 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `mild_mixing_relative_products_v1.pdf.ots` certifies `mild_mixing_relative_products_v1.pdf` (SHA-256 `e44d83415cd32da0f2b24d3ba50432f0499a7df76bcf80ff21af957af926376c`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:08 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25774309
- **GitHub:** https://github.com/david44hello/paper_mild_mixing_relative_products/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25774309`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_mild_mixing_relative_products/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_mild_mixing_relative_products`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `mild_mixing_relative_products_v1.pdf` and `mild_mixing_relative_products_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
