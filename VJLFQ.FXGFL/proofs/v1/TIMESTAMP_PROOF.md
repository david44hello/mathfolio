# Cryptographic Timestamp Proof — paper_carlsson_rank_conjecture_polynomial_degree (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_conjecture_polynomial_degree (v1)`
- **Proof Package Generated:** `2026-12-31 13:50:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `db9677f2e4af3b8234e2348dbbf9d61514d6e44488126261be400f86058ce251`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 13:50:06 UTC** (signed by DigiCert, serial `0x94364CD8A12C0ACB919751A78E20D4D4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 13:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_conjecture_polynomial_degree_v1.pdf` | 627,202 | `ff1604f1a7edf0c6da4d29ce99458c507a72aab8adc0573090325cf73f27e50b` |
| `carlsson_rank_conjecture_polynomial_degree_v1.tex` | 107,948 | `bf39e123cce3958de7a41f2774d15a9d413b53d4405d6cd3100bb879787bf58f` |
| `carlsson_rank_conjecture_polynomial_degree_v1_source.zip` | 29,114 | `d10c966ba06559def50c26c1f16e39defbbf94f75bb1dafdee4236c94187b0df` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `db9677f2e4af3b8234e2348dbbf9d61514d6e44488126261be400f86058ce251`) at **`2026-12-31 13:50:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_conjecture_polynomial_degree_v1.pdf.tsr` certifies `carlsson_rank_conjecture_polynomial_degree_v1.pdf` (SHA-256 `ff1604f1a7edf0c6da4d29ce99458c507a72aab8adc0573090325cf73f27e50b`) at **`2026-12-31 13:50:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `db9677f2e4af3b8234e2348dbbf9d61514d6e44488126261be400f86058ce251`) — **Pending Bitcoin confirmation — submitted 2026-12-31 13:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_conjecture_polynomial_degree_v1.pdf.ots` certifies `carlsson_rank_conjecture_polynomial_degree_v1.pdf` (SHA-256 `ff1604f1a7edf0c6da4d29ce99458c507a72aab8adc0573090325cf73f27e50b`) — **Pending Bitcoin confirmation — submitted 2026-12-31 13:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25835152
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_conjecture_polynomial_degree/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25835152`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_polynomial_degree/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_polynomial_degree`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_conjecture_polynomial_degree (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_conjecture_polynomial_degree_v1.pdf` and `carlsson_rank_conjecture_polynomial_degree_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
