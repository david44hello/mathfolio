# Cryptographic Timestamp Proof — paper_carlsson_rank_quadratic_generators_odd_primes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_quadratic_generators_odd_primes (v1)`
- **Proof Package Generated:** `2026-12-31 04:55:42 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `dbd0224f1b1761d8368fd4fd69583507c853d6e252ac68614baf80b8576d8069`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:55:36 UTC** (signed by DigiCert, serial `0x8ABD966247F67C2E3F5F1D7B973ADD50`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_quadratic_generators_odd_primes_v1.pdf` | 1,790,809 | `910a19c7db02f76eae40f50ee5d5f6261e1017520a3c46e2e513dd5787b0d060` |
| `carlsson_rank_quadratic_generators_odd_primes_v1.tex` | 808,071 | `a698d83c9dc8f9c2085c350c2c88f2881500ccbd59a1754431f97528886962d8` |
| `carlsson_rank_quadratic_generators_odd_primes_v1_source.zip` | 261,272 | `9e530a9577c7290822fbc39ea5ce8143bd048868c2cb93aed7da82141a422def` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `dbd0224f1b1761d8368fd4fd69583507c853d6e252ac68614baf80b8576d8069`) at **`2026-12-31 04:55:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_quadratic_generators_odd_primes_v1.pdf.tsr` certifies `carlsson_rank_quadratic_generators_odd_primes_v1.pdf` (SHA-256 `910a19c7db02f76eae40f50ee5d5f6261e1017520a3c46e2e513dd5787b0d060`) at **`2026-12-31 04:55:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `dbd0224f1b1761d8368fd4fd69583507c853d6e252ac68614baf80b8576d8069`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_quadratic_generators_odd_primes_v1.pdf.ots` certifies `carlsson_rank_quadratic_generators_odd_primes_v1.pdf` (SHA-256 `910a19c7db02f76eae40f50ee5d5f6261e1017520a3c46e2e513dd5787b0d060`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821389
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_quadratic_generators_odd_primes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821389`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_quadratic_generators_odd_primes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_quadratic_generators_odd_primes`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_quadratic_generators_odd_primes_v1.pdf` and `carlsson_rank_quadratic_generators_odd_primes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
