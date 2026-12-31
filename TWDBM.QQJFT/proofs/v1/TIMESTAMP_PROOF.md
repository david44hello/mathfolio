# Cryptographic Timestamp Proof — paper_three_list_edge_colouring_crossings_cycles (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_three_list_edge_colouring_crossings_cycles (v1)`
- **Proof Package Generated:** `2026-12-31 08:45:51 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b10eadeef70e58ee7af8c1990e89d93c22f41ce472c2be418506daeead5dd436`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 08:45:45 UTC** (signed by DigiCert, serial `0x753E133D831243B7153D1D4B2DE7D0AF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 08:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `three_list_edge_colouring_crossings_cycles_v1.pdf` | 860,861 | `25bb1abd0422f845534f22f0cb9c440b05566bd8431fccb5cd0a241a8a86a482` |
| `three_list_edge_colouring_crossings_cycles_v1.tex` | 345,254 | `81ddacc55de9653343596dd158753ca6e3da607b29fdbef13ea6ec763771fdf6` |
| `three_list_edge_colouring_crossings_cycles_v1_source.zip` | 113,237 | `d0defb9d1b947c22f9e47d5e2a4c3e9cb3c4e036f858562d7f693c6628d94378` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b10eadeef70e58ee7af8c1990e89d93c22f41ce472c2be418506daeead5dd436`) at **`2026-12-31 08:45:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `three_list_edge_colouring_crossings_cycles_v1.pdf.tsr` certifies `three_list_edge_colouring_crossings_cycles_v1.pdf` (SHA-256 `25bb1abd0422f845534f22f0cb9c440b05566bd8431fccb5cd0a241a8a86a482`) at **`2026-12-31 08:45:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b10eadeef70e58ee7af8c1990e89d93c22f41ce472c2be418506daeead5dd436`) — **Pending Bitcoin confirmation — submitted 2026-12-31 08:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `three_list_edge_colouring_crossings_cycles_v1.pdf.ots` certifies `three_list_edge_colouring_crossings_cycles_v1.pdf` (SHA-256 `25bb1abd0422f845534f22f0cb9c440b05566bd8431fccb5cd0a241a8a86a482`) — **Pending Bitcoin confirmation — submitted 2026-12-31 08:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821582
- **GitHub:** https://github.com/david44hello/paper_three_list_edge_colouring_crossings_cycles/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821582`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_three_list_edge_colouring_crossings_cycles/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_three_list_edge_colouring_crossings_cycles`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_three_list_edge_colouring_crossings_cycles (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `three_list_edge_colouring_crossings_cycles_v1.pdf` and `three_list_edge_colouring_crossings_cycles_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
