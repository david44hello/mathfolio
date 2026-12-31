# Cryptographic Timestamp Proof — paper_carlsson_rank_multiscale_even_unconditional (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_rank_multiscale_even_unconditional (v1)`
- **Proof Package Generated:** `2026-12-31 23:45:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `790f01d315d50e863c981215e9cac703710f2f749d0baac321b5738c9634f6a9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 23:45:08 UTC** (signed by DigiCert, serial `0xD2EA7AA2C54B39AA0C71A78207D40672`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 23:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_rank_multiscale_even_unconditional_v1.pdf` | 953,526 | `06d4c4815514772ceda5018d7fd0f6fd72f36c3d6de8362d40050e55fcce5356` |
| `carlsson_rank_multiscale_even_unconditional_v1.tex` | 247,034 | `4b23b278831424a3023827512bbe02e6f438153e7b91e517609128424ebdc96c` |
| `carlsson_rank_multiscale_even_unconditional_v1_source.zip` | 77,187 | `107ef99140dddb0d5a41c265942431c5a39c1ed4580f0c944eefbd342e113a03` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `790f01d315d50e863c981215e9cac703710f2f749d0baac321b5738c9634f6a9`) at **`2026-12-31 23:45:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_rank_multiscale_even_unconditional_v1.pdf.tsr` certifies `carlsson_rank_multiscale_even_unconditional_v1.pdf` (SHA-256 `06d4c4815514772ceda5018d7fd0f6fd72f36c3d6de8362d40050e55fcce5356`) at **`2026-12-31 23:45:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `790f01d315d50e863c981215e9cac703710f2f749d0baac321b5738c9634f6a9`) — **Pending Bitcoin confirmation — submitted 2026-12-31 23:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_rank_multiscale_even_unconditional_v1.pdf.ots` certifies `carlsson_rank_multiscale_even_unconditional_v1.pdf` (SHA-256 `06d4c4815514772ceda5018d7fd0f6fd72f36c3d6de8362d40050e55fcce5356`) — **Pending Bitcoin confirmation — submitted 2026-12-31 23:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25852632
- **GitHub:** https://github.com/david44hello/paper_carlsson_rank_multiscale_even_unconditional/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25852632`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_rank_multiscale_even_unconditional/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_rank_multiscale_even_unconditional`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_rank_multiscale_even_unconditional (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_rank_multiscale_even_unconditional_v1.pdf` and `carlsson_rank_multiscale_even_unconditional_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
