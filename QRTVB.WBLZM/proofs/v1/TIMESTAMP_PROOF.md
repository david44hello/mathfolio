# Cryptographic Timestamp Proof — paper_carlsson_rank_conjecture_linear_chow (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_conjecture_linear_chow (v1)`
- **Proof Package Generated:** `2027-01-01 03:00:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ce27eb45a605ded167877aafe49c73b1d65d2df167246578abd8b9a0c157e082`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 03:00:07 UTC** (signed by DigiCert, serial `0x1CDF75500039AE22F436DAE9FA719620`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 03:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_conjecture_linear_chow_v1.pdf` | 632,337 | `dd8de7c9a6dafbe73ba5ab1ca45c807808fe50de7fd1fdfee5206989364f7b8d` |
| `carlsson_rank_conjecture_linear_chow_v1.tex` | 106,791 | `4beb4d36f4b86093d50308d5455b01ecff09ff00a9e16a0f4858e1c00a672436` |
| `carlsson_rank_conjecture_linear_chow_v1_source.zip` | 30,288 | `9ef24f8fac3b8250b8aa58a16579f4e2379a79c402f894917fd7447e23ab3852` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ce27eb45a605ded167877aafe49c73b1d65d2df167246578abd8b9a0c157e082`) at **`2027-01-01 03:00:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_conjecture_linear_chow_v1.pdf.tsr` certifies `carlsson_rank_conjecture_linear_chow_v1.pdf` (SHA-256 `dd8de7c9a6dafbe73ba5ab1ca45c807808fe50de7fd1fdfee5206989364f7b8d`) at **`2027-01-01 03:00:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ce27eb45a605ded167877aafe49c73b1d65d2df167246578abd8b9a0c157e082`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_conjecture_linear_chow_v1.pdf.ots` certifies `carlsson_rank_conjecture_linear_chow_v1.pdf` (SHA-256 `dd8de7c9a6dafbe73ba5ab1ca45c807808fe50de7fd1fdfee5206989364f7b8d`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25856625
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_conjecture_linear_chow/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25856625`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_linear_chow/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_linear_chow`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_conjecture_linear_chow (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_conjecture_linear_chow_v1.pdf` and `carlsson_rank_conjecture_linear_chow_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
