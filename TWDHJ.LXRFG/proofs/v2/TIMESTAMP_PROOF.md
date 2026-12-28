# Cryptographic Timestamp Proof — paper_periodic_triangulations_rsw (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_periodic_triangulations_rsw (v2)`
- **Proof Package Generated:** `2026-12-28 02:20:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1408c52d269e7a45dfe9bf8552bdccd8d07f159403bda40f51c58597a0230090`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 02:20:23 UTC** (signed by DigiCert, serial `0x14E89E10EF53DA1405415E243855D6F7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 02:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `rsw_periodic_triangulations_v2.pdf` | 717,116 | `76e19fd55050713f6ed1d7bb082b8c0eb670df6283662e6d8df1ee5ed022d2a0` |
| `rsw_periodic_triangulations_v2.tex` | 201,268 | `d65ea4bc353b5eff39921ae2206e59a5cbec9d194195789646ba600f35a90d97` |
| `rsw_periodic_triangulations_v2_source.zip` | 56,743 | `39d9aa2c64d2e41f8b5fbd07a40ac5cabf6e08723209e8257e8205f597e98e91` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1408c52d269e7a45dfe9bf8552bdccd8d07f159403bda40f51c58597a0230090`) at **`2026-12-28 02:20:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `rsw_periodic_triangulations_v2.pdf.tsr` certifies `rsw_periodic_triangulations_v2.pdf` (SHA-256 `76e19fd55050713f6ed1d7bb082b8c0eb670df6283662e6d8df1ee5ed022d2a0`) at **`2026-12-28 02:20:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1408c52d269e7a45dfe9bf8552bdccd8d07f159403bda40f51c58597a0230090`) — **Pending Bitcoin confirmation — submitted 2026-12-28 02:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `rsw_periodic_triangulations_v2.pdf.ots` certifies `rsw_periodic_triangulations_v2.pdf` (SHA-256 `76e19fd55050713f6ed1d7bb082b8c0eb670df6283662e6d8df1ee5ed022d2a0`) — **Pending Bitcoin confirmation — submitted 2026-12-28 02:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25702097
- **GitHub:** https://github.com/david44hello/paper_periodic_triangulations_rsw/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25702097`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_periodic_triangulations_rsw/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_periodic_triangulations_rsw`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_periodic_triangulations_rsw (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `rsw_periodic_triangulations_v2.pdf` and `rsw_periodic_triangulations_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
