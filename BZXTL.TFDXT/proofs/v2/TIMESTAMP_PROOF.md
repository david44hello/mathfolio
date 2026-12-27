# Cryptographic Timestamp Proof — paper_stationary_segments_zonotopes_slicing (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_stationary_segments_zonotopes_slicing (v2)`
- **Proof Package Generated:** `2026-12-27 15:37:44 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3306675683a5088b18152d2cec20b6617d0066aa5a997680ad805fa909d92bbc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 15:37:38 UTC** (signed by DigiCert, serial `0x63B61B60F6B86EDDD792C736C927FE8E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 15:37 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `stationary_segments_zonotopes_v2.pdf` | 570,861 | `866dbc4158fbe6aa25610d31528cd771e7670504c223741afabc1ba320a8c6e1` |
| `stationary_segments_zonotopes_v2.tex` | 86,083 | `b58378ecb8095febd202e05ad70dcba88a9968d6014c8db8a5e81f25ef80ef31` |
| `stationary_segments_zonotopes_v2_source.zip` | 33,617 | `66fd76e94291174c845f5fe7a74e795345d1f204f3ddd557ecd5302fa84b68fd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3306675683a5088b18152d2cec20b6617d0066aa5a997680ad805fa909d92bbc`) at **`2026-12-27 15:37:38 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `stationary_segments_zonotopes_v2.pdf.tsr` certifies `stationary_segments_zonotopes_v2.pdf` (SHA-256 `866dbc4158fbe6aa25610d31528cd771e7670504c223741afabc1ba320a8c6e1`) at **`2026-12-27 15:37:38 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3306675683a5088b18152d2cec20b6617d0066aa5a997680ad805fa909d92bbc`) — **Pending Bitcoin confirmation — submitted 2026-12-27 15:37 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `stationary_segments_zonotopes_v2.pdf.ots` certifies `stationary_segments_zonotopes_v2.pdf` (SHA-256 `866dbc4158fbe6aa25610d31528cd771e7670504c223741afabc1ba320a8c6e1`) — **Pending Bitcoin confirmation — submitted 2026-12-27 15:37 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25690490
- **GitHub:** https://github.com/david44hello/paper_stationary_segments_zonotopes_slicing/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25690490`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_stationary_segments_zonotopes_slicing/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_stationary_segments_zonotopes_slicing`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_stationary_segments_zonotopes_slicing (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `stationary_segments_zonotopes_v2.pdf` and `stationary_segments_zonotopes_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
