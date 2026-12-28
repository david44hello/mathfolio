# Cryptographic Timestamp Proof — paper_growing_gap_convex_domains (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_growing_gap_convex_domains (v2)`
- **Proof Package Generated:** `2026-12-28 13:40:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `913a0603c4724966a686b6525da5a55a7f60df03bcd8439c52c628616a911bb2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 13:40:09 UTC** (signed by DigiCert, serial `0x6764E33AA535791D8F31ED26D79E33B9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 13:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `growing_gap_convex_domains_v2.pdf` | 367,223 | `4a665b8a59e99fc64e6f19595934d0a68bfee8ddf927dea2750ff38994b9382a` |
| `growing_gap_convex_domains_v2.tex` | 33,270 | `96979a9c37e6d7cb40eb79247465a6edbf5a33994ebe86e546d341d667729152` |
| `growing_gap_convex_domains_v2_source.zip` | 12,787 | `9c580dbd050bfd66718c6c9aec5d2701ba4dd4f0f637754904f839101e9bcdcc` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `913a0603c4724966a686b6525da5a55a7f60df03bcd8439c52c628616a911bb2`) at **`2026-12-28 13:40:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `growing_gap_convex_domains_v2.pdf.tsr` certifies `growing_gap_convex_domains_v2.pdf` (SHA-256 `4a665b8a59e99fc64e6f19595934d0a68bfee8ddf927dea2750ff38994b9382a`) at **`2026-12-28 13:40:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `913a0603c4724966a686b6525da5a55a7f60df03bcd8439c52c628616a911bb2`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `growing_gap_convex_domains_v2.pdf.ots` certifies `growing_gap_convex_domains_v2.pdf` (SHA-256 `4a665b8a59e99fc64e6f19595934d0a68bfee8ddf927dea2750ff38994b9382a`) — **Pending Bitcoin confirmation — submitted 2026-12-28 13:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_growing_gap_convex_domains/tree/v2
- **Wayback Machine** (`https://github.com/david44hello/paper_growing_gap_convex_domains/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_growing_gap_convex_domains`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_growing_gap_convex_domains (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `growing_gap_convex_domains_v2.pdf` and `growing_gap_convex_domains_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
