# Cryptographic Timestamp Proof — paper_electrostatic_pull_in_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_electrostatic_pull_in_bounds (v1)`
- **Proof Package Generated:** `2026-12-28 09:52:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `db1e1817f62fecaec562dc6332e896acca4a49d524b9ba39736e8793d7857930`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 09:52:09 UTC** (signed by DigiCert, serial `0xB388F320754526714BA76793C5C3A30F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 09:52 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `electrostatic_pull_in_bounds_v1.pdf` | 1,167,759 | `900a381cb095603ae783aee3e0dfabbd05a799b3b74c45ff33d968bb2fedc40c` |
| `electrostatic_pull_in_bounds_v1.tex` | 238,992 | `0f40d58b7d080a8f181f7f5c651ad25f3b772976ed60410eaab0c072fb2c7e68` |
| `electrostatic_pull_in_bounds_v1_source.zip` | 236,608 | `1cc86cc153b29c26899d1ef61cdbfa97d526af5b0eca2f0b2c34d441ed2e843f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `db1e1817f62fecaec562dc6332e896acca4a49d524b9ba39736e8793d7857930`) at **`2026-12-28 09:52:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `electrostatic_pull_in_bounds_v1.pdf.tsr` certifies `electrostatic_pull_in_bounds_v1.pdf` (SHA-256 `900a381cb095603ae783aee3e0dfabbd05a799b3b74c45ff33d968bb2fedc40c`) at **`2026-12-28 09:52:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `db1e1817f62fecaec562dc6332e896acca4a49d524b9ba39736e8793d7857930`) — **Pending Bitcoin confirmation — submitted 2026-12-28 09:52 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `electrostatic_pull_in_bounds_v1.pdf.ots` certifies `electrostatic_pull_in_bounds_v1.pdf` (SHA-256 `900a381cb095603ae783aee3e0dfabbd05a799b3b74c45ff33d968bb2fedc40c`) — **Pending Bitcoin confirmation — submitted 2026-12-28 09:52 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25712308
- **GitHub:** https://github.com/david44hello/paper_electrostatic_pull_in_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25712308`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_electrostatic_pull_in_bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_electrostatic_pull_in_bounds`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `electrostatic_pull_in_bounds_v1.pdf` and `electrostatic_pull_in_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
