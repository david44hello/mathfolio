# Cryptographic Timestamp Proof — paper_free_boundary_minimal_hypersurfaces (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_free_boundary_minimal_hypersurfaces (v1)`
- **Proof Package Generated:** `2026-12-30 05:35:20 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f64c8a8d5c3612ff1a1ca9dae20bcc45002a5220f0acd97047c57deadccaa76a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 05:35:14 UTC** (signed by DigiCert, serial `0x0A8FD377AD0CEF9AD5D12D554D667E1B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 05:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `free_boundary_minimal_hypersurfaces_v1.pdf` | 1,676,916 | `2704fc3acbba6b5c216d53faa14e40c4c219927bb870155e953043d78dc0e2e6` |
| `free_boundary_minimal_hypersurfaces_v1.tex` | 737,821 | `084925b3fec1d6f8943c903c0c14928b88e3f004bbcd3743665a0517632acf17` |
| `free_boundary_minimal_hypersurfaces_v1_source.zip` | 213,102 | `57e3441639c52e345b0434dab123168b809c66394e4df979d9a7a6e4c908827d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f64c8a8d5c3612ff1a1ca9dae20bcc45002a5220f0acd97047c57deadccaa76a`) at **`2026-12-30 05:35:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `free_boundary_minimal_hypersurfaces_v1.pdf.tsr` certifies `free_boundary_minimal_hypersurfaces_v1.pdf` (SHA-256 `2704fc3acbba6b5c216d53faa14e40c4c219927bb870155e953043d78dc0e2e6`) at **`2026-12-30 05:35:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f64c8a8d5c3612ff1a1ca9dae20bcc45002a5220f0acd97047c57deadccaa76a`) — **Pending Bitcoin confirmation — submitted 2026-12-30 05:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `free_boundary_minimal_hypersurfaces_v1.pdf.ots` certifies `free_boundary_minimal_hypersurfaces_v1.pdf` (SHA-256 `2704fc3acbba6b5c216d53faa14e40c4c219927bb870155e953043d78dc0e2e6`) — **Pending Bitcoin confirmation — submitted 2026-12-30 05:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25779235
- **GitHub:** https://github.com/david44hello/paper_free_boundary_minimal_hypersurfaces/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25779235`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_free_boundary_minimal_hypersurfaces/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_free_boundary_minimal_hypersurfaces`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_free_boundary_minimal_hypersurfaces (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `free_boundary_minimal_hypersurfaces_v1.pdf` and `free_boundary_minimal_hypersurfaces_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
