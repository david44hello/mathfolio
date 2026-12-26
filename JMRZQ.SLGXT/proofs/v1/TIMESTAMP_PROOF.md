# Cryptographic Timestamp Proof — paper_growing_gap_convex_domains (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_growing_gap_convex_domains (v1)`
- **Proof Package Generated:** `2026-12-26 16:35:51 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8deebc174b3678ee3befe24b0e5310cb7f41fe847c659199ff4ebc0b91a9f5f4`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 16:35:45 UTC** (signed by DigiCert, serial `0xC84004B2C269EA767879715D385D2157`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 16:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `growing_gap_convex_domains_v1.pdf` | 362,431 | `defc4c0ba998716197ded69e0967fcd156a195eb5d8d4797944a5a10db6b9670` |
| `growing_gap_convex_domains_v1.tex` | 31,346 | `beea5c34dee433426b9fea081c2438518a7bc5a0961d36f5d9d5b5f7eb028f4e` |
| `growing_gap_convex_domains_v1_source.zip` | 12,163 | `83a4e1bb09d06b74fab0885338a4ab533d0a9b01b5d779a5e7b83d16fead7b6e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8deebc174b3678ee3befe24b0e5310cb7f41fe847c659199ff4ebc0b91a9f5f4`) at **`2026-12-26 16:35:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `growing_gap_convex_domains_v1.pdf.tsr` certifies `growing_gap_convex_domains_v1.pdf` (SHA-256 `defc4c0ba998716197ded69e0967fcd156a195eb5d8d4797944a5a10db6b9670`) at **`2026-12-26 16:35:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8deebc174b3678ee3befe24b0e5310cb7f41fe847c659199ff4ebc0b91a9f5f4`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `growing_gap_convex_domains_v1.pdf.ots` certifies `growing_gap_convex_domains_v1.pdf` (SHA-256 `defc4c0ba998716197ded69e0967fcd156a195eb5d8d4797944a5a10db6b9670`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25661362
- **GitHub:** https://github.com/david44hello/paper_growing_gap_convex_domains/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25661362`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_growing_gap_convex_domains/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_growing_gap_convex_domains`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_growing_gap_convex_domains (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `growing_gap_convex_domains_v1.pdf` and `growing_gap_convex_domains_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
