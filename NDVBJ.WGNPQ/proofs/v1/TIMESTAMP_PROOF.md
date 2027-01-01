# Cryptographic Timestamp Proof — paper_list_edge_colouring_two_common_colours (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_list_edge_colouring_two_common_colours (v1)`
- **Proof Package Generated:** `2027-01-01 09:10:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8b82c32ade9a4eda0119b7e215a9e020159d1ec4e51ef166746bd89d803b1680`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 09:10:06 UTC** (signed by DigiCert, serial `0x6C4045A7ECF1DE5B899F4AAA5609472B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 09:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `list_edge_colouring_two_common_colours_v1.pdf` | 470,263 | `7e0a0b206c6a427361121fe8d7b7cbfce068f67f279fb0b7fcbbac73b596b43c` |
| `list_edge_colouring_two_common_colours_v1.tex` | 79,823 | `69354e88a61f0993059b2bb804b3bd36d8fc01fa5cc97f69df72ee95c5f9a379` |
| `list_edge_colouring_two_common_colours_v1_source.zip` | 26,123 | `775a54d962e2571b870d6ee1b952ebddf979f95a1c021354da896ecd2268abf4` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8b82c32ade9a4eda0119b7e215a9e020159d1ec4e51ef166746bd89d803b1680`) at **`2027-01-01 09:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `list_edge_colouring_two_common_colours_v1.pdf.tsr` certifies `list_edge_colouring_two_common_colours_v1.pdf` (SHA-256 `7e0a0b206c6a427361121fe8d7b7cbfce068f67f279fb0b7fcbbac73b596b43c`) at **`2027-01-01 09:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8b82c32ade9a4eda0119b7e215a9e020159d1ec4e51ef166746bd89d803b1680`) — **Pending Bitcoin confirmation — submitted 2027-01-01 09:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `list_edge_colouring_two_common_colours_v1.pdf.ots` certifies `list_edge_colouring_two_common_colours_v1.pdf` (SHA-256 `7e0a0b206c6a427361121fe8d7b7cbfce068f67f279fb0b7fcbbac73b596b43c`) — **Pending Bitcoin confirmation — submitted 2027-01-01 09:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25862403
- **GitHub:** https://github.com/david44hello/paper_list_edge_colouring_two_common_colours/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25862403`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_list_edge_colouring_two_common_colours/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_list_edge_colouring_two_common_colours`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_list_edge_colouring_two_common_colours (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `list_edge_colouring_two_common_colours_v1.pdf` and `list_edge_colouring_two_common_colours_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
