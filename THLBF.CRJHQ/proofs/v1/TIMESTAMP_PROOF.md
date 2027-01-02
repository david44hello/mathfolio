# Cryptographic Timestamp Proof — paper_common_palettes_multi_hub_list_edge_colouring (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_common_palettes_multi_hub_list_edge_colouring (v1)`
- **Proof Package Generated:** `2027-01-02 02:08:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3ea93bca4e5de23673ba75a3f540ecc7b573f10ec6e305777cf2af9660a4482b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 02:08:06 UTC** (signed by DigiCert, serial `0x28E26CD4639599468C1C7E09BD2286D3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 02:08 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `common_palettes_multi_hub_list_edge_colouring_v1.pdf` | 1,172,310 | `f1ba0ac63012ac70d1442de9f21ba8fb5bc4e462c2ebbd0c48255808b2aeda84` |
| `common_palettes_multi_hub_list_edge_colouring_v1.tex` | 520,470 | `9f3ec8e43648c6a182a81188ae265d36c9db5cbbd5bfd06f211ea2f4e1ebbba6` |
| `common_palettes_multi_hub_list_edge_colouring_v1_source.zip` | 165,760 | `2b688f8f944d8e9505b1b2cccb1a7a393f780b384525d5f68372d380720d3e30` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3ea93bca4e5de23673ba75a3f540ecc7b573f10ec6e305777cf2af9660a4482b`) at **`2027-01-02 02:08:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `common_palettes_multi_hub_list_edge_colouring_v1.pdf.tsr` certifies `common_palettes_multi_hub_list_edge_colouring_v1.pdf` (SHA-256 `f1ba0ac63012ac70d1442de9f21ba8fb5bc4e462c2ebbd0c48255808b2aeda84`) at **`2027-01-02 02:08:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3ea93bca4e5de23673ba75a3f540ecc7b573f10ec6e305777cf2af9660a4482b`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:08 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `common_palettes_multi_hub_list_edge_colouring_v1.pdf.ots` certifies `common_palettes_multi_hub_list_edge_colouring_v1.pdf` (SHA-256 `f1ba0ac63012ac70d1442de9f21ba8fb5bc4e462c2ebbd0c48255808b2aeda84`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:08 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886583
- **GitHub:** https://github.com/david44hello/paper_common_palettes_multi_hub_list_edge_colouring/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886583`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_common_palettes_multi_hub_list_edge_colouring/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_common_palettes_multi_hub_list_edge_colouring`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_common_palettes_multi_hub_list_edge_colouring (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `common_palettes_multi_hub_list_edge_colouring_v1.pdf` and `common_palettes_multi_hub_list_edge_colouring_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
