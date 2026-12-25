# Cryptographic Timestamp Proof — paper_percolation_exponents_periodic_triangulations (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_percolation_exponents_periodic_triangulations (v1)`
- **Proof Package Generated:** `2026-12-25 21:28:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4c14961a3e7f6ab6966a5651881eda00154400edb26f2a9d8f1956c4f737c174`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 21:28:21 UTC** (signed by DigiCert, serial `0x39AC8A79D766EF834709B785514CA941`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 21:28 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `percolation_exponents_periodic_triangulations.pdf` | 730,847 | `fe2b4732285c01aa977415d600d3c256875a7cfd00dfabc27f6b6eb3de214918` |
| `percolation_exponents_periodic_triangulations.tex` | 37,745 | `7fc1a207ffbfc2cf1dc214e38fa33f6f949437d492f79b709e45728b53f2c51f` |
| `percolation_exponents_periodic_triangulations_source.zip` | 56,776 | `5a3662892e4d145babac77124a10e98c8107865dd57c41990575bf39efa2d404` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4c14961a3e7f6ab6966a5651881eda00154400edb26f2a9d8f1956c4f737c174`) at **`2026-12-25 21:28:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `percolation_exponents_periodic_triangulations.pdf.tsr` certifies `percolation_exponents_periodic_triangulations.pdf` (SHA-256 `fe2b4732285c01aa977415d600d3c256875a7cfd00dfabc27f6b6eb3de214918`) at **`2026-12-25 21:28:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4c14961a3e7f6ab6966a5651881eda00154400edb26f2a9d8f1956c4f737c174`) — **Pending Bitcoin confirmation — submitted 2026-12-25 21:28 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `percolation_exponents_periodic_triangulations.pdf.ots` certifies `percolation_exponents_periodic_triangulations.pdf` (SHA-256 `fe2b4732285c01aa977415d600d3c256875a7cfd00dfabc27f6b6eb3de214918`) — **Pending Bitcoin confirmation — submitted 2026-12-25 21:28 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25641133
- **GitHub:** https://github.com/david44hello/paper_percolation_exponents_periodic_triangulations/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25641133`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_percolation_exponents_periodic_triangulations/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_percolation_exponents_periodic_triangulations`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_percolation_exponents_periodic_triangulations (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `percolation_exponents_periodic_triangulations.pdf` and `percolation_exponents_periodic_triangulations.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
