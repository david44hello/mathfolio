# Cryptographic Timestamp Proof — paper_five-term-progressions-mod-125 (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_five-term-progressions-mod-125 (v1)`
- **Proof Package Generated:** `2026-12-31 08:55:20 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `be205c431efd35788c4b3d085c40f425948a513e772b93b542283e93fb11da65`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 08:55:14 UTC** (signed by DigiCert, serial `0x51BE7519D240EFF8CEC6398D6D2AB344`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 08:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `five_term_progressions_mod_125_v1.pdf` | 370,831 | `95ed7dcf8291fdc17e6f2bc304afa08739a392d852c10290f6d23f2c08196371` |
| `five_term_progressions_mod_125_v1.tex` | 15,381 | `f8c759d877efa905c2d8e91bfad1378ee7a748759179662cb33c0e79f517abb3` |
| `five_term_progressions_mod_125_v1_source.zip` | 6,782 | `43a0742402c2111c8582ff7fcae158e564e2ad5d6488c91a5f40c1d7193b0e17` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `be205c431efd35788c4b3d085c40f425948a513e772b93b542283e93fb11da65`) at **`2026-12-31 08:55:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `five_term_progressions_mod_125_v1.pdf.tsr` certifies `five_term_progressions_mod_125_v1.pdf` (SHA-256 `95ed7dcf8291fdc17e6f2bc304afa08739a392d852c10290f6d23f2c08196371`) at **`2026-12-31 08:55:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `be205c431efd35788c4b3d085c40f425948a513e772b93b542283e93fb11da65`) — **Pending Bitcoin confirmation — submitted 2026-12-31 08:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `five_term_progressions_mod_125_v1.pdf.ots` certifies `five_term_progressions_mod_125_v1.pdf` (SHA-256 `95ed7dcf8291fdc17e6f2bc304afa08739a392d852c10290f6d23f2c08196371`) — **Pending Bitcoin confirmation — submitted 2026-12-31 08:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25826961
- **GitHub:** https://github.com/david44hello/paper_five-term-progressions-mod-125/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25826961`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_five-term-progressions-mod-125/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_five-term-progressions-mod-125`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_five-term-progressions-mod-125 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `five_term_progressions_mod_125_v1.pdf` and `five_term_progressions_mod_125_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
