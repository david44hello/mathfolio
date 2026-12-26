# Cryptographic Timestamp Proof — paper_riesz_means_below_order_one (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_riesz_means_below_order_one (v2)`
- **Proof Package Generated:** `2026-12-26 20:59:02 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a5395091a27206227301491b86871dab89e80468479b50da4b72c2dc0524c0c8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 20:59:00 UTC** (signed by DigiCert, serial `0x02E8C95E05CAAF4EF761AA305D322183`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 20:59 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `riesz_means_below_order_one_v2.pdf` | 594,509 | `15100a5b611c38ad741b9da44b2c29f218c78204b799b2ea52dbc92dbfc7b9e5` |
| `riesz_means_below_order_one_v2.tex` | 120,586 | `0089baaf0ae51feaa18aaa56c066728646677bf8c3facc66f3741bb9694496d9` |
| `riesz_means_below_order_one_v2_source.zip` | 42,965 | `d552feb19572e8fce4ed0af059724f9a1bb2f81d78b5c7a03c729a61368ebd34` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a5395091a27206227301491b86871dab89e80468479b50da4b72c2dc0524c0c8`) at **`2026-12-26 20:59:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `riesz_means_below_order_one_v2.pdf.tsr` certifies `riesz_means_below_order_one_v2.pdf` (SHA-256 `15100a5b611c38ad741b9da44b2c29f218c78204b799b2ea52dbc92dbfc7b9e5`) at **`2026-12-26 20:59:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a5395091a27206227301491b86871dab89e80468479b50da4b72c2dc0524c0c8`) — **Pending Bitcoin confirmation — submitted 2026-12-26 20:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `riesz_means_below_order_one_v2.pdf.ots` certifies `riesz_means_below_order_one_v2.pdf` (SHA-256 `15100a5b611c38ad741b9da44b2c29f218c78204b799b2ea52dbc92dbfc7b9e5`) — **Pending Bitcoin confirmation — submitted 2026-12-26 20:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25666736
- **GitHub:** https://github.com/david44hello/paper_riesz_means_below_order_one/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25666736`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_riesz_means_below_order_one/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_riesz_means_below_order_one`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_riesz_means_below_order_one (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `riesz_means_below_order_one_v2.pdf` and `riesz_means_below_order_one_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
