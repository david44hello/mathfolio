# Cryptographic Timestamp Proof — paper_heat_kernels_compact_perturbations (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_heat_kernels_compact_perturbations (v1)`
- **Proof Package Generated:** `2026-12-29 22:15:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c182fbc21445884cc65a3cd77a2f9ae437c568d9e86d2275463e684c1d7ca20f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 22:15:07 UTC** (signed by DigiCert, serial `0x99DEE05A6F9B136EBEB553B2B588191C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 22:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `heat_kernels_compact_perturbations_v1.pdf` | 396,055 | `099844302bb6453bc98ebb7944c3107fa6dca20789fac3de335ee0526e3b2f95` |
| `heat_kernels_compact_perturbations_v1.tex` | 29,390 | `a8fa22905056624dae43b50fc7ec3e985715b44a67a377970a0b94ac2abbc5f9` |
| `heat_kernels_compact_perturbations_v1_source.zip` | 10,968 | `6cd09843029cec1ffa98669b65b0d3d67986ee090f065b2e17d9a54735b8f35a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c182fbc21445884cc65a3cd77a2f9ae437c568d9e86d2275463e684c1d7ca20f`) at **`2026-12-29 22:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `heat_kernels_compact_perturbations_v1.pdf.tsr` certifies `heat_kernels_compact_perturbations_v1.pdf` (SHA-256 `099844302bb6453bc98ebb7944c3107fa6dca20789fac3de335ee0526e3b2f95`) at **`2026-12-29 22:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c182fbc21445884cc65a3cd77a2f9ae437c568d9e86d2275463e684c1d7ca20f`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `heat_kernels_compact_perturbations_v1.pdf.ots` certifies `heat_kernels_compact_perturbations_v1.pdf` (SHA-256 `099844302bb6453bc98ebb7944c3107fa6dca20789fac3de335ee0526e3b2f95`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25770132
- **GitHub:** https://github.com/david44hello/paper_heat_kernels_compact_perturbations/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25770132`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_heat_kernels_compact_perturbations/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_heat_kernels_compact_perturbations`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `heat_kernels_compact_perturbations_v1.pdf` and `heat_kernels_compact_perturbations_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
