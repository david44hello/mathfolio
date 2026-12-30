# Cryptographic Timestamp Proof — paper_rank_conjecture_odd_primes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_rank_conjecture_odd_primes (v1)`
- **Proof Package Generated:** `2026-12-30 01:05:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c7782c0d721e7488ef4c92b37f4d4670b754a6e7e68ac19d4a0a47d664cdd5a7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 01:05:07 UTC** (signed by DigiCert, serial `0xDAFE53D25ED629B08A663EE83B8AFD3E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 01:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `rank_conjecture_odd_primes_v1.pdf` | 1,365,933 | `4d901845a3952ce7d7270c753de8a9350f75378b59e3cba3aae5bb537f80e281` |
| `rank_conjecture_odd_primes_v1.tex` | 566,361 | `b2ad341e14db324fa6184ce9757185b769faefbf5d5b329db88b6dfc013c15ee` |
| `rank_conjecture_odd_primes_v1_source.zip` | 192,179 | `921e3b8f28c8460844771c9af3176de767dbb4a03e26d50e349ccebc4cb97a4e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c7782c0d721e7488ef4c92b37f4d4670b754a6e7e68ac19d4a0a47d664cdd5a7`) at **`2026-12-30 01:05:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `rank_conjecture_odd_primes_v1.pdf.tsr` certifies `rank_conjecture_odd_primes_v1.pdf` (SHA-256 `4d901845a3952ce7d7270c753de8a9350f75378b59e3cba3aae5bb537f80e281`) at **`2026-12-30 01:05:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c7782c0d721e7488ef4c92b37f4d4670b754a6e7e68ac19d4a0a47d664cdd5a7`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `rank_conjecture_odd_primes_v1.pdf.ots` certifies `rank_conjecture_odd_primes_v1.pdf` (SHA-256 `4d901845a3952ce7d7270c753de8a9350f75378b59e3cba3aae5bb537f80e281`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771566
- **GitHub:** https://github.com/david44hello/paper_rank_conjecture_odd_primes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771566`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_rank_conjecture_odd_primes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_rank_conjecture_odd_primes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_rank_conjecture_odd_primes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `rank_conjecture_odd_primes_v1.pdf` and `rank_conjecture_odd_primes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
