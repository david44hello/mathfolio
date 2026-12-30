# Cryptographic Timestamp Proof — paper_hadwiger_illumination_coordinate_inequalities (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_coordinate_inequalities (v1)`
- **Proof Package Generated:** `2026-12-30 20:30:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6d9de2f7d27482a95dc9708c6d190bbc70721a33acca83d0a84b2364aa19f4b1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 20:30:08 UTC** (signed by DigiCert, serial `0x4721C475F44C14C7B83C7FA2366FE7FA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 20:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_coordinate_inequalities_v1.pdf` | 833,560 | `887028a7844501d671ab9ff5c021af1ba33d0f1e8b07114a5fef9d258a772ccf` |
| `hadwiger_illumination_coordinate_inequalities_v1.tex` | 297,089 | `d34e5b9bf1b59e01b5de8e70b332448b176f3c9e11d09e6256b99968dbcb5ded` |
| `hadwiger_illumination_coordinate_inequalities_v1_source.zip` | 95,922 | `78f74a13a7a793c3cf405667e1faa15b09b6ee0c943a3881624ca5a87a2fd4ec` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6d9de2f7d27482a95dc9708c6d190bbc70721a33acca83d0a84b2364aa19f4b1`) at **`2026-12-30 20:30:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_coordinate_inequalities_v1.pdf.tsr` certifies `hadwiger_illumination_coordinate_inequalities_v1.pdf` (SHA-256 `887028a7844501d671ab9ff5c021af1ba33d0f1e8b07114a5fef9d258a772ccf`) at **`2026-12-30 20:30:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6d9de2f7d27482a95dc9708c6d190bbc70721a33acca83d0a84b2364aa19f4b1`) — **Pending Bitcoin confirmation — submitted 2026-12-30 20:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_coordinate_inequalities_v1.pdf.ots` certifies `hadwiger_illumination_coordinate_inequalities_v1.pdf` (SHA-256 `887028a7844501d671ab9ff5c021af1ba33d0f1e8b07114a5fef9d258a772ccf`) — **Pending Bitcoin confirmation — submitted 2026-12-30 20:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25807458
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_coordinate_inequalities/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25807458`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_coordinate_inequalities/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_coordinate_inequalities`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_coordinate_inequalities (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_coordinate_inequalities_v1.pdf` and `hadwiger_illumination_coordinate_inequalities_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
