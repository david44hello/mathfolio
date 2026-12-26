# Cryptographic Timestamp Proof — paper_fixed_linear_chart_percolation_triangulations (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_fixed_linear_chart_percolation_triangulations (v2)`
- **Proof Package Generated:** `2026-12-26 10:28:01 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8d0ce3c4a7c215c3aaf48a8292158b971ef36f5abd43903ac15132810d97f025`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 10:27:55 UTC** (signed by DigiCert, serial `0xF9AFBA965132DECE1803AFE23A92938D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 10:27 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `fixed_linear_chart_percolation_triangulations_v2.pdf` | 388,936 | `3546f6c4a700293789fe8b1e8895f4bb109ae80c6dfd481fffba76b565576aca` |
| `fixed_linear_chart_percolation_triangulations_v2.tex` | 42,340 | `89d0ba6b3885b3924a65865dad3d2a42685dd27caeb9c39645b1c3831860d9fa` |
| `fixed_linear_chart_percolation_triangulations_v2_source.zip` | 16,064 | `c86ec0e02167cab021e12d5d09d96a797e3a683ad91cede9c0218a4599a69c68` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8d0ce3c4a7c215c3aaf48a8292158b971ef36f5abd43903ac15132810d97f025`) at **`2026-12-26 10:27:55 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `fixed_linear_chart_percolation_triangulations_v2.pdf.tsr` certifies `fixed_linear_chart_percolation_triangulations_v2.pdf` (SHA-256 `3546f6c4a700293789fe8b1e8895f4bb109ae80c6dfd481fffba76b565576aca`) at **`2026-12-26 10:27:55 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8d0ce3c4a7c215c3aaf48a8292158b971ef36f5abd43903ac15132810d97f025`) — **Pending Bitcoin confirmation — submitted 2026-12-26 10:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `fixed_linear_chart_percolation_triangulations_v2.pdf.ots` certifies `fixed_linear_chart_percolation_triangulations_v2.pdf` (SHA-256 `3546f6c4a700293789fe8b1e8895f4bb109ae80c6dfd481fffba76b565576aca`) — **Pending Bitcoin confirmation — submitted 2026-12-26 10:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25653072
- **GitHub:** https://github.com/david44hello/paper_fixed_linear_chart_percolation_triangulations/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25653072`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_fixed_linear_chart_percolation_triangulations/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_fixed_linear_chart_percolation_triangulations`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_fixed_linear_chart_percolation_triangulations (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `fixed_linear_chart_percolation_triangulations_v2.pdf` and `fixed_linear_chart_percolation_triangulations_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
