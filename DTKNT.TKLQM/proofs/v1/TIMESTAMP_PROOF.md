# Cryptographic Timestamp Proof — paper_carlsson_rank_bound_degree_four_odd_primes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_bound_degree_four_odd_primes (v1)`
- **Proof Package Generated:** `2026-12-30 02:18:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ae8ea8ea105b137dba5708a865e54e10c76f1afb6db8a6e07c44e8d7b60ea945`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 02:18:08 UTC** (signed by DigiCert, serial `0xFBE9F3B3ABEDFDD4916D7EA8914135F1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 02:18 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_bound_degree_four_odd_primes_v1.pdf` | 1,355,457 | `12e0b60524e16307a7a604734fa500a8bcb60c644baae3f68c666d4a97817f48` |
| `carlsson_rank_bound_degree_four_odd_primes_v1.tex` | 542,844 | `cf5a5264272d0da6c843861f7a10bf997183bc6e78c5921bddb65025eabf1067` |
| `carlsson_rank_bound_degree_four_odd_primes_v1_source.zip` | 180,824 | `b83bcc99eac7f55b3917566de0830baf9709e2f835b6f3bfb3f9b606cf077e66` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ae8ea8ea105b137dba5708a865e54e10c76f1afb6db8a6e07c44e8d7b60ea945`) at **`2026-12-30 02:18:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_bound_degree_four_odd_primes_v1.pdf.tsr` certifies `carlsson_rank_bound_degree_four_odd_primes_v1.pdf` (SHA-256 `12e0b60524e16307a7a604734fa500a8bcb60c644baae3f68c666d4a97817f48`) at **`2026-12-30 02:18:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ae8ea8ea105b137dba5708a865e54e10c76f1afb6db8a6e07c44e8d7b60ea945`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_bound_degree_four_odd_primes_v1.pdf.ots` certifies `carlsson_rank_bound_degree_four_odd_primes_v1.pdf` (SHA-256 `12e0b60524e16307a7a604734fa500a8bcb60c644baae3f68c666d4a97817f48`) — **Pending Bitcoin confirmation — submitted 2026-12-30 02:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771782
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_bound_degree_four_odd_primes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771782`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_bound_degree_four_odd_primes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_bound_degree_four_odd_primes`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_bound_degree_four_odd_primes_v1.pdf` and `carlsson_rank_bound_degree_four_odd_primes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
