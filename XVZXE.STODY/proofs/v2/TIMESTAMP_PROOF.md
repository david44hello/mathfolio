# Cryptographic Timestamp Proof — paper_siegel-hilbert-periods (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_siegel-hilbert-periods (v2)`
- **Proof Package Generated:** `2026-12-23 05:27:45 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6b40cf1d85de93a051a064caa20f7fb266e5f51165d1f4728af4f248a0aa6d75`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 05:27:43 UTC** (signed by DigiCert, serial `0x9535018E9214328B8DB2C6A60558D3DB`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 05:27 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `goel_siegel_hilbert_periods_v2_frozen.pdf` | 1,035,126 | `26d5208adee9f8ace61bb76f46dcacfba82d99d2c1e0aa0fcff2842753100e1d` |
| `goel_siegel_hilbert_periods_v2.tex` | 300,508 | `f178d13c18c6d8a44385a886197daf9c9e452d71327fa80b818fae932b6d6e71` |
| `goel_siegel_hilbert_periods_v2_source.zip` | 87,509 | `4b32726a90f1fc02f6b0624ca2a24418861aefe161efb9f51bcd85d714b18ba0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6b40cf1d85de93a051a064caa20f7fb266e5f51165d1f4728af4f248a0aa6d75`) at **`2026-12-23 05:27:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `goel_siegel_hilbert_periods_v2_frozen.pdf.tsr` certifies `goel_siegel_hilbert_periods_v2_frozen.pdf` (SHA-256 `26d5208adee9f8ace61bb76f46dcacfba82d99d2c1e0aa0fcff2842753100e1d`) at **`2026-12-23 05:27:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6b40cf1d85de93a051a064caa20f7fb266e5f51165d1f4728af4f248a0aa6d75`) — **Pending Bitcoin confirmation — submitted 2026-12-23 05:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `goel_siegel_hilbert_periods_v2_frozen.pdf.ots` certifies `goel_siegel_hilbert_periods_v2_frozen.pdf` (SHA-256 `26d5208adee9f8ace61bb76f46dcacfba82d99d2c1e0aa0fcff2842753100e1d`) — **Pending Bitcoin confirmation — submitted 2026-12-23 05:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25552950
- **GitHub:** https://github.com/david44hello/paper_siegel-hilbert-periods/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25552950`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_siegel-hilbert-periods/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_siegel-hilbert-periods`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `goel_siegel_hilbert_periods_v2_frozen.pdf` and `goel_siegel_hilbert_periods_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
