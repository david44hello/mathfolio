# Cryptographic Timestamp Proof — paper_carlsson_rank_bound_bounded_cyclic_norms (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_bound_bounded_cyclic_norms (v1)`
- **Proof Package Generated:** `2026-12-31 04:30:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0b527aa6e11df112fd5fafc0e18d5482b37083c529be30956f623704f256647b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:30:08 UTC** (signed by DigiCert, serial `0xD407434EC4A8ACB57BF23B7F4E3F84CF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_bound_bounded_cyclic_norms_v1.pdf` | 856,007 | `39aa16e8f3354e8f8bfa19603ce18f3ab13f0357bc92a04cbfb48cfcb60b0175` |
| `carlsson_rank_bound_bounded_cyclic_norms_v1.tex` | 218,277 | `c0591936c13fbbbbb09e1d9abebc147850af3e1b92b77786197cb5d43f49bf0f` |
| `carlsson_rank_bound_bounded_cyclic_norms_v1_source.zip` | 67,605 | `0b9766e48369b8e4d8b2034f48ba2a3d7952bf81297eb5e82c36b0b625d7194c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0b527aa6e11df112fd5fafc0e18d5482b37083c529be30956f623704f256647b`) at **`2026-12-31 04:30:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_bound_bounded_cyclic_norms_v1.pdf.tsr` certifies `carlsson_rank_bound_bounded_cyclic_norms_v1.pdf` (SHA-256 `39aa16e8f3354e8f8bfa19603ce18f3ab13f0357bc92a04cbfb48cfcb60b0175`) at **`2026-12-31 04:30:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0b527aa6e11df112fd5fafc0e18d5482b37083c529be30956f623704f256647b`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_bound_bounded_cyclic_norms_v1.pdf.ots` certifies `carlsson_rank_bound_bounded_cyclic_norms_v1.pdf` (SHA-256 `39aa16e8f3354e8f8bfa19603ce18f3ab13f0357bc92a04cbfb48cfcb60b0175`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821280
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_bound_bounded_cyclic_norms/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821280`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_bound_bounded_cyclic_norms/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_bound_bounded_cyclic_norms`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_bound_bounded_cyclic_norms (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_bound_bounded_cyclic_norms_v1.pdf` and `carlsson_rank_bound_bounded_cyclic_norms_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
