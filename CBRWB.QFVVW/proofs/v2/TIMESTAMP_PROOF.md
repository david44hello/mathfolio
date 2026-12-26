# Cryptographic Timestamp Proof — paper_navier_stokes_no_slip_singular_points (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_navier_stokes_no_slip_singular_points (v2)`
- **Proof Package Generated:** `2026-12-26 08:48:06 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `650c0c80519f0d3fedf88017caf9a7b99249b3db68e9b8be58bbc7a643326cf5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 08:48:00 UTC** (signed by DigiCert, serial `0xF8B822A25216C03A36C20A81D8C6E796`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 08:48 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `navier_stokes_no_slip_singular_points_v2.pdf` | 423,527 | `8ca33af48766118fac92c80d5512014a96fff0fe01cb63ea310c49891a0d07a9` |
| `navier_stokes_no_slip_singular_points_v2.tex` | 36,547 | `87d4c217fe91c5f5abaa1803e4ead8f552ea7896a6635e158f4985dce45466bc` |
| `navier_stokes_no_slip_singular_points_v2_source.zip` | 14,006 | `80483d2003a582385bf4620ef85586d363d8422aac16ee124cba45dc74e5dffb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `650c0c80519f0d3fedf88017caf9a7b99249b3db68e9b8be58bbc7a643326cf5`) at **`2026-12-26 08:48:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `navier_stokes_no_slip_singular_points_v2.pdf.tsr` certifies `navier_stokes_no_slip_singular_points_v2.pdf` (SHA-256 `8ca33af48766118fac92c80d5512014a96fff0fe01cb63ea310c49891a0d07a9`) at **`2026-12-26 08:48:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `650c0c80519f0d3fedf88017caf9a7b99249b3db68e9b8be58bbc7a643326cf5`) — **Pending Bitcoin confirmation — submitted 2026-12-26 08:48 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `navier_stokes_no_slip_singular_points_v2.pdf.ots` certifies `navier_stokes_no_slip_singular_points_v2.pdf` (SHA-256 `8ca33af48766118fac92c80d5512014a96fff0fe01cb63ea310c49891a0d07a9`) — **Pending Bitcoin confirmation — submitted 2026-12-26 08:48 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25651212
- **GitHub:** https://github.com/david44hello/paper_navier_stokes_no_slip_singular_points/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25651212`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_navier_stokes_no_slip_singular_points/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_navier_stokes_no_slip_singular_points`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_navier_stokes_no_slip_singular_points (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `navier_stokes_no_slip_singular_points_v2.pdf` and `navier_stokes_no_slip_singular_points_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
