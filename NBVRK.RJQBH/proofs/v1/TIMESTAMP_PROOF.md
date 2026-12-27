# Cryptographic Timestamp Proof — paper_stationary_segment_projection (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_stationary_segment_projection (v1)`
- **Proof Package Generated:** `2026-12-27 15:56:03 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `81c6801b678651905d465dbdd1d59fb59f9211b211e82296d414673f70848cb0`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 15:55:57 UTC** (signed by DigiCert, serial `0xB7342E8A58AB4FB472659852C0BC9F16`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 15:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `stationary_segment_projection_v1.pdf` | 434,067 | `1767bfe6366db38d8b9200486a01aebb6be9da9228e45a4d45b6e25837201711` |
| `stationary_segment_projection_v1.tex` | 42,798 | `dd7338d3193787c11b87532134fb5cb9862f209c6627940713b4d7d6c62c391a` |
| `stationary_segment_projection_v1_source.zip` | 17,302 | `c707ae1da1993c03d7a50a651f10a197d474990f43b7172817c3425808f07017` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `81c6801b678651905d465dbdd1d59fb59f9211b211e82296d414673f70848cb0`) at **`2026-12-27 15:55:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `stationary_segment_projection_v1.pdf.tsr` certifies `stationary_segment_projection_v1.pdf` (SHA-256 `1767bfe6366db38d8b9200486a01aebb6be9da9228e45a4d45b6e25837201711`) at **`2026-12-27 15:55:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `81c6801b678651905d465dbdd1d59fb59f9211b211e82296d414673f70848cb0`) — **Pending Bitcoin confirmation — submitted 2026-12-27 15:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `stationary_segment_projection_v1.pdf.ots` certifies `stationary_segment_projection_v1.pdf` (SHA-256 `1767bfe6366db38d8b9200486a01aebb6be9da9228e45a4d45b6e25837201711`) — **Pending Bitcoin confirmation — submitted 2026-12-27 15:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25690862
- **GitHub:** https://github.com/david44hello/paper_stationary_segment_projection/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25690862`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_stationary_segment_projection/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_stationary_segment_projection`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_stationary_segment_projection (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `stationary_segment_projection_v1.pdf` and `stationary_segment_projection_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
