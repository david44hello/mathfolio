# Cryptographic Timestamp Proof — paper_prime_period_normal_form (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_prime_period_normal_form (v1)`
- **Proof Package Generated:** `2026-12-29 22:05:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6b3b289201d5e61ba91a1629aa48538c9e0169a4ba4670a12a70fac9a3616398`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 22:05:06 UTC** (signed by DigiCert, serial `0x2DEEF2F7B90D7ABF24ACE883D3F8B34A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 22:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `prime_period_normal_form_v1.pdf` | 453,549 | `bebf3058f89da3a228ec9f00928a2cd306b5fef1f271e8fa08d1d5e612e14e0e` |
| `prime_period_normal_form_v1.tex` | 62,160 | `65df7ad8ca472749fb24ca86a86eb0217d8d1d0d90febe27d622731a52b3f60b` |
| `prime_period_normal_form_v1_source.zip` | 23,318 | `74f9ebcdcd34abad5e072b1972f0f83eeda46ba6899868f47421c88fe982e6e2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6b3b289201d5e61ba91a1629aa48538c9e0169a4ba4670a12a70fac9a3616398`) at **`2026-12-29 22:05:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `prime_period_normal_form_v1.pdf.tsr` certifies `prime_period_normal_form_v1.pdf` (SHA-256 `bebf3058f89da3a228ec9f00928a2cd306b5fef1f271e8fa08d1d5e612e14e0e`) at **`2026-12-29 22:05:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6b3b289201d5e61ba91a1629aa48538c9e0169a4ba4670a12a70fac9a3616398`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `prime_period_normal_form_v1.pdf.ots` certifies `prime_period_normal_form_v1.pdf` (SHA-256 `bebf3058f89da3a228ec9f00928a2cd306b5fef1f271e8fa08d1d5e612e14e0e`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25770105
- **GitHub:** https://github.com/david44hello/paper_prime_period_normal_form/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25770105`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_prime_period_normal_form/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_prime_period_normal_form`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `prime_period_normal_form_v1.pdf` and `prime_period_normal_form_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
