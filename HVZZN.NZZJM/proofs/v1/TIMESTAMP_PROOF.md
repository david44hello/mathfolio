# Cryptographic Timestamp Proof — paper_anisotropic-bulk-transport-site-percolation (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_anisotropic-bulk-transport-site-percolation (v1)`
- **Proof Package Generated:** `2026-12-25 21:05:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7373fa7767b9d7a6eb89b59987aa711b8c2765fc578d10fb021b0fddc71df35e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 21:05:20 UTC** (signed by DigiCert, serial `0xB93A9699051CE6605F479DF7BC253A65`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 21:05 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `anisotropic_bulk_transport_site_percolation.pdf` | 621,563 | `3f4c80ed300c847bdebb3dd245ce36b7cddfc635f02b8450f8ffe7c8dc2c4584` |
| `anisotropic_bulk_transport_site_percolation.tex` | 154,120 | `e86ef900ef430010347c8418b730cc6d20cb6491c7d94cdbc24672f265a2f348` |
| `anisotropic_bulk_transport_site_percolation_source.zip` | 46,843 | `2bdcb730c70f59f2411b21d9570ebcdae84d3c5634ba7a06037d87d8dc86ade6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7373fa7767b9d7a6eb89b59987aa711b8c2765fc578d10fb021b0fddc71df35e`) at **`2026-12-25 21:05:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `anisotropic_bulk_transport_site_percolation.pdf.tsr` certifies `anisotropic_bulk_transport_site_percolation.pdf` (SHA-256 `3f4c80ed300c847bdebb3dd245ce36b7cddfc635f02b8450f8ffe7c8dc2c4584`) at **`2026-12-25 21:05:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7373fa7767b9d7a6eb89b59987aa711b8c2765fc578d10fb021b0fddc71df35e`) — **Pending Bitcoin confirmation — submitted 2026-12-25 21:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `anisotropic_bulk_transport_site_percolation.pdf.ots` certifies `anisotropic_bulk_transport_site_percolation.pdf` (SHA-256 `3f4c80ed300c847bdebb3dd245ce36b7cddfc635f02b8450f8ffe7c8dc2c4584`) — **Pending Bitcoin confirmation — submitted 2026-12-25 21:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25639837
- **GitHub:** https://github.com/david44hello/paper_anisotropic-bulk-transport-site-percolation/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25639837`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_anisotropic-bulk-transport-site-percolation/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_anisotropic-bulk-transport-site-percolation`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_anisotropic-bulk-transport-site-percolation (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `anisotropic_bulk_transport_site_percolation.pdf` and `anisotropic_bulk_transport_site_percolation.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
