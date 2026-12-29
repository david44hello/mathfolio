# Cryptographic Timestamp Proof — paper_dilation_extinction (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_dilation_extinction (v1)`
- **Proof Package Generated:** `2026-12-29 22:05:10 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4ca89038d4cea0f86656cfe944184fa663cb0e8e4de4e8ae507049ffea433391`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 22:05:08 UTC** (signed by DigiCert, serial `0x16825BF08DEEB17FA5D993EC9109C441`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 22:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `dilation_extinction_v1.pdf` | 367,762 | `15a500dcab50bd27dd624fda5b3992740d3d0933553cbae5353e037e2b27d8f1` |
| `dilation_extinction_v1.tex` | 18,148 | `96db95ab301c74572a604c3bdae216e09386ffe4c10b47e7285ed6c13bae8323` |
| `dilation_extinction_v1_source.zip` | 7,599 | `722466bcbfc4c5162a639d3d34b201b9221384d10df25b12932eaba3e8f4e75a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4ca89038d4cea0f86656cfe944184fa663cb0e8e4de4e8ae507049ffea433391`) at **`2026-12-29 22:05:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `dilation_extinction_v1.pdf.tsr` certifies `dilation_extinction_v1.pdf` (SHA-256 `15a500dcab50bd27dd624fda5b3992740d3d0933553cbae5353e037e2b27d8f1`) at **`2026-12-29 22:05:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4ca89038d4cea0f86656cfe944184fa663cb0e8e4de4e8ae507049ffea433391`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `dilation_extinction_v1.pdf.ots` certifies `dilation_extinction_v1.pdf` (SHA-256 `15a500dcab50bd27dd624fda5b3992740d3d0933553cbae5353e037e2b27d8f1`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25770016
- **GitHub:** https://github.com/david44hello/paper_dilation_extinction/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25770016`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_dilation_extinction/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_dilation_extinction`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `dilation_extinction_v1.pdf` and `dilation_extinction_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
