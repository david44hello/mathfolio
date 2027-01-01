# Cryptographic Timestamp Proof — paper_list_edge_colouring_colour_supports (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_list_edge_colouring_colour_supports (v2)`
- **Proof Package Generated:** `2027-01-01 09:20:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `aac0863dddf23861d71b33376772f8eddd9ffa00c3b4f59a6eea063d3d6b6308`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 09:20:08 UTC** (signed by DigiCert, serial `0x69FB5AA719077A0213D5764636040E49`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 09:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `list_edge_colouring_colour_supports_v2.pdf` | 1,109,573 | `04cdb169503b9b1b248312ea7972bc5685eb7dc52a37d77bf62261e4ff1b00bc` |
| `list_edge_colouring_colour_supports_v2.tex` | 546,403 | `08c94c1e88bad9d7d1820d5ce8e7c5576aec81fe59bc09a6257a98d6a5ef8285` |
| `list_edge_colouring_colour_supports_v2_source.zip` | 175,728 | `e5061cf59ff49bad3b7697d1a0860493e65900e08cd4d851d36a73ef9118d482` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `aac0863dddf23861d71b33376772f8eddd9ffa00c3b4f59a6eea063d3d6b6308`) at **`2027-01-01 09:20:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `list_edge_colouring_colour_supports_v2.pdf.tsr` certifies `list_edge_colouring_colour_supports_v2.pdf` (SHA-256 `04cdb169503b9b1b248312ea7972bc5685eb7dc52a37d77bf62261e4ff1b00bc`) at **`2027-01-01 09:20:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `aac0863dddf23861d71b33376772f8eddd9ffa00c3b4f59a6eea063d3d6b6308`) — **Pending Bitcoin confirmation — submitted 2027-01-01 09:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `list_edge_colouring_colour_supports_v2.pdf.ots` certifies `list_edge_colouring_colour_supports_v2.pdf` (SHA-256 `04cdb169503b9b1b248312ea7972bc5685eb7dc52a37d77bf62261e4ff1b00bc`) — **Pending Bitcoin confirmation — submitted 2027-01-01 09:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25862467
- **GitHub:** https://github.com/david44hello/paper_list_edge_colouring_colour_supports/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25862467`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_list_edge_colouring_colour_supports/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_list_edge_colouring_colour_supports`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_list_edge_colouring_colour_supports (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `list_edge_colouring_colour_supports_v2.pdf` and `list_edge_colouring_colour_supports_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
