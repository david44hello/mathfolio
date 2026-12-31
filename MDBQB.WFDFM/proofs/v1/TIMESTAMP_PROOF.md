# Cryptographic Timestamp Proof — paper_carlsson_rank_conjecture_vector_bundle_sieve (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_conjecture_vector_bundle_sieve (v1)`
- **Proof Package Generated:** `2026-12-31 19:25:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0e4cba90694da75ab05302a337cd602f93078014f35ea23b1a9e0d9877473912`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 19:25:06 UTC** (signed by DigiCert, serial `0x4D6D38905B0A7972682B0FE77713CC15`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 19:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_conjecture_vector_bundle_sieve_v1.pdf` | 607,630 | `78812b0fd67ca56b48e52f6f0673a8d1b93da3bd8b4f7a61fa6105f8dd4575ab` |
| `carlsson_rank_conjecture_vector_bundle_sieve_v1.tex` | 95,686 | `e007adcbaaeb918f2d7a126240eef47d86ccfd070fec144b0fb03dec93942a8d` |
| `carlsson_rank_conjecture_vector_bundle_sieve_v1_source.zip` | 26,971 | `d6ea0ffdb20f1b140e9017f949fed95cbc5c77094e035f4a20b0f5ed8611c18b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0e4cba90694da75ab05302a337cd602f93078014f35ea23b1a9e0d9877473912`) at **`2026-12-31 19:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_conjecture_vector_bundle_sieve_v1.pdf.tsr` certifies `carlsson_rank_conjecture_vector_bundle_sieve_v1.pdf` (SHA-256 `78812b0fd67ca56b48e52f6f0673a8d1b93da3bd8b4f7a61fa6105f8dd4575ab`) at **`2026-12-31 19:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0e4cba90694da75ab05302a337cd602f93078014f35ea23b1a9e0d9877473912`) — **Pending Bitcoin confirmation — submitted 2026-12-31 19:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_conjecture_vector_bundle_sieve_v1.pdf.ots` certifies `carlsson_rank_conjecture_vector_bundle_sieve_v1.pdf` (SHA-256 `78812b0fd67ca56b48e52f6f0673a8d1b93da3bd8b4f7a61fa6105f8dd4575ab`) — **Pending Bitcoin confirmation — submitted 2026-12-31 19:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25844408
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_conjecture_vector_bundle_sieve/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25844408`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_vector_bundle_sieve/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_vector_bundle_sieve`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_conjecture_vector_bundle_sieve (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_conjecture_vector_bundle_sieve_v1.pdf` and `carlsson_rank_conjecture_vector_bundle_sieve_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
