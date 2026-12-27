# Cryptographic Timestamp Proof — paper_navier_stokes_double_exponential (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_navier_stokes_double_exponential (v2)`
- **Proof Package Generated:** `2026-12-27 10:40:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5cbdf89b745f4c03114142f66ab4f78eb6484c90edc61f9b40e46ddeb88103b5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 10:40:29 UTC** (signed by DigiCert, serial `0xE980811CBDF0FAFCE4D65C43078E2CFD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 10:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `navier_stokes_double_exponential_v2.pdf` | 538,376 | `5389e81712ceef0f6dfd0c5395e6401b481dae977469938a5253441d48df94df` |
| `navier_stokes_double_exponential_v2.tex` | 78,298 | `d2f4119613f4d8373a2aff48710496e9ee4ea25d789f7289775a7cfe4ff09c1a` |
| `navier_stokes_double_exponential_v2_source.zip` | 28,085 | `714a9d513d95681e4bd706b2eaa8a4d7d9732d0bd40782ddca92a7eaf4c4467c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5cbdf89b745f4c03114142f66ab4f78eb6484c90edc61f9b40e46ddeb88103b5`) at **`2026-12-27 10:40:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `navier_stokes_double_exponential_v2.pdf.tsr` certifies `navier_stokes_double_exponential_v2.pdf` (SHA-256 `5389e81712ceef0f6dfd0c5395e6401b481dae977469938a5253441d48df94df`) at **`2026-12-27 10:40:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5cbdf89b745f4c03114142f66ab4f78eb6484c90edc61f9b40e46ddeb88103b5`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `navier_stokes_double_exponential_v2.pdf.ots` certifies `navier_stokes_double_exponential_v2.pdf` (SHA-256 `5389e81712ceef0f6dfd0c5395e6401b481dae977469938a5253441d48df94df`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25683350
- **GitHub:** https://github.com/david44hello/paper_navier_stokes_double_exponential/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25683350`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_navier_stokes_double_exponential/tree/v2`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_navier_stokes_double_exponential`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_navier_stokes_double_exponential (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `navier_stokes_double_exponential_v2.pdf` and `navier_stokes_double_exponential_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
