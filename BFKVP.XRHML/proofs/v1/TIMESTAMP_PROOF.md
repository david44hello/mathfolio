# Cryptographic Timestamp Proof — paper_even_log_concave_quadratic_variance (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_even_log_concave_quadratic_variance (v1)`
- **Proof Package Generated:** `2026-12-26 18:06:10 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c21b7bd4653bd43e2951c138456df4edde92d2c1c523103fea38d5139ec4fb32`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 18:05:53 UTC** (signed by DigiCert, serial `0x2D3E88B37C7FD84CA88ACE545999377A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 18:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `even_log_concave_quadratic_variance_v1.pdf` | 383,924 | `02906d34aaef04f8636961766bdbcd7c65432ad794d8be53028d761a13fa0bbc` |
| `even_log_concave_quadratic_variance_v1.tex` | 29,105 | `3da0278628e18b447fb47e069b75e7ecba0d88834e442ab8107517def5dda167` |
| `even_log_concave_quadratic_variance_v1_source.zip` | 11,472 | `face9c557c44f1f85e04aa7dbb5c239bdcc118e01f9039d50bd50bb66250a06d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c21b7bd4653bd43e2951c138456df4edde92d2c1c523103fea38d5139ec4fb32`) at **`2026-12-26 18:05:53 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `even_log_concave_quadratic_variance_v1.pdf.tsr` certifies `even_log_concave_quadratic_variance_v1.pdf` (SHA-256 `02906d34aaef04f8636961766bdbcd7c65432ad794d8be53028d761a13fa0bbc`) at **`2026-12-26 18:05:53 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c21b7bd4653bd43e2951c138456df4edde92d2c1c523103fea38d5139ec4fb32`) — **Pending Bitcoin confirmation — submitted 2026-12-26 18:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `even_log_concave_quadratic_variance_v1.pdf.ots` certifies `even_log_concave_quadratic_variance_v1.pdf` (SHA-256 `02906d34aaef04f8636961766bdbcd7c65432ad794d8be53028d761a13fa0bbc`) — **Pending Bitcoin confirmation — submitted 2026-12-26 18:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25664166
- **GitHub:** https://github.com/david44hello/paper_even_log_concave_quadratic_variance/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25664166`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_even_log_concave_quadratic_variance/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_even_log_concave_quadratic_variance`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_even_log_concave_quadratic_variance (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `even_log_concave_quadratic_variance_v1.pdf` and `even_log_concave_quadratic_variance_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
