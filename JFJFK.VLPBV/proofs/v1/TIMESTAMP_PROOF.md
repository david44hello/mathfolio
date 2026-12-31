# Cryptographic Timestamp Proof — paper_carlsson_rank_odd_primes_excess_generators (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_odd_primes_excess_generators (v1)`
- **Proof Package Generated:** `2026-12-31 16:15:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `565c03f5112023c7e7b52c0f8ede81f511bfe4b60839f757ecd51beb6d245b52`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 16:15:07 UTC** (signed by DigiCert, serial `0x1F94380F0ACED8E259EB9D40A5D483AD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 16:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_odd_primes_excess_generators_v1.pdf` | 916,117 | `9fc620048a4520ab140477fca1c82a9a2ef7d48cc3af47ee3dc623ef691e30c8` |
| `carlsson_rank_odd_primes_excess_generators_v1.tex` | 276,591 | `37727710818a9c8ed045625fdba9dcd7ab8f834fbfe24706a08a704ab9b8d9b0` |
| `carlsson_rank_odd_primes_excess_generators_v1_source.zip` | 88,758 | `92e385eca8f34ae404872f4206f37e88527a61f53e8b7be279dc90805679eb64` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `565c03f5112023c7e7b52c0f8ede81f511bfe4b60839f757ecd51beb6d245b52`) at **`2026-12-31 16:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_odd_primes_excess_generators_v1.pdf.tsr` certifies `carlsson_rank_odd_primes_excess_generators_v1.pdf` (SHA-256 `9fc620048a4520ab140477fca1c82a9a2ef7d48cc3af47ee3dc623ef691e30c8`) at **`2026-12-31 16:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `565c03f5112023c7e7b52c0f8ede81f511bfe4b60839f757ecd51beb6d245b52`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_odd_primes_excess_generators_v1.pdf.ots` certifies `carlsson_rank_odd_primes_excess_generators_v1.pdf` (SHA-256 `9fc620048a4520ab140477fca1c82a9a2ef7d48cc3af47ee3dc623ef691e30c8`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25839096
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_odd_primes_excess_generators/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25839096`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_odd_primes_excess_generators/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_odd_primes_excess_generators`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_odd_primes_excess_generators (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_odd_primes_excess_generators_v1.pdf` and `carlsson_rank_odd_primes_excess_generators_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
