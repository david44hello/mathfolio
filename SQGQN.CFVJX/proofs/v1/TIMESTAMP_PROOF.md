# Cryptographic Timestamp Proof — paper_carlsson_rank_conjecture_support_codimension_transfer (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_conjecture_support_codimension_transfer (v1)`
- **Proof Package Generated:** `2027-01-01 00:05:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8babc346c9086d5a6eb419bbe07e0565f75840636651981e93ce009057a4d6a0`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 00:05:07 UTC** (signed by DigiCert, serial `0xED8191F469BA269E7B657780E0B2E331`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 00:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_conjecture_support_codimension_transfer_v1.pdf` | 653,504 | `7a659c70c83224fb2b19142dcef1715caaf53b291d0512ba90e0d2fdd64cb86b` |
| `carlsson_rank_conjecture_support_codimension_transfer_v1.tex` | 109,854 | `3718668865960769f412a753d96e33d695a39c54cd8cd95bfe77afd757eeb04b` |
| `carlsson_rank_conjecture_support_codimension_transfer_v1_source.zip` | 31,679 | `eeab3f38f06157c8a0e974d69e891d78ba08d32faa750d4fe26ca51d45f6d55c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8babc346c9086d5a6eb419bbe07e0565f75840636651981e93ce009057a4d6a0`) at **`2027-01-01 00:05:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_conjecture_support_codimension_transfer_v1.pdf.tsr` certifies `carlsson_rank_conjecture_support_codimension_transfer_v1.pdf` (SHA-256 `7a659c70c83224fb2b19142dcef1715caaf53b291d0512ba90e0d2fdd64cb86b`) at **`2027-01-01 00:05:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8babc346c9086d5a6eb419bbe07e0565f75840636651981e93ce009057a4d6a0`) — **Pending Bitcoin confirmation — submitted 2027-01-01 00:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_conjecture_support_codimension_transfer_v1.pdf.ots` certifies `carlsson_rank_conjecture_support_codimension_transfer_v1.pdf` (SHA-256 `7a659c70c83224fb2b19142dcef1715caaf53b291d0512ba90e0d2fdd64cb86b`) — **Pending Bitcoin confirmation — submitted 2027-01-01 00:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25853607
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_conjecture_support_codimension_transfer/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25853607`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_support_codimension_transfer/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_conjecture_support_codimension_transfer`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_conjecture_support_codimension_transfer (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_conjecture_support_codimension_transfer_v1.pdf` and `carlsson_rank_conjecture_support_codimension_transfer_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
