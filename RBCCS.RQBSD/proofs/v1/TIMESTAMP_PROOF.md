# Cryptographic Timestamp Proof — paper_coulomb_maxwell_landau_relaxation (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_coulomb_maxwell_landau_relaxation (v1)`
- **Proof Package Generated:** `2026-12-31 16:35:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b39633b404cc1020b2712138c8518bf428853aa5bb5897d030061fed3f3c42be`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 16:35:07 UTC** (signed by DigiCert, serial `0x79F4B0DDFDF3DE2002AEBF2F7B93DCD6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 16:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `coulomb_maxwell_landau_relaxation_v1.pdf` | 870,320 | `ea68f1710f487884ba61a84453636c239626c92deaf2afb7a5cabe12f9e0bb98` |
| `coulomb_maxwell_landau_relaxation_v1.tex` | 202,417 | `df4bd31945ab244dc9ea15753519e3281d71db1c2e0404eb7e505fe7fad2e1aa` |
| `coulomb_maxwell_landau_relaxation_v1_source.zip` | 55,256 | `691d155d3e140eff6971b845e120a8b8cf82224898deda267432747d12aa80af` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b39633b404cc1020b2712138c8518bf428853aa5bb5897d030061fed3f3c42be`) at **`2026-12-31 16:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `coulomb_maxwell_landau_relaxation_v1.pdf.tsr` certifies `coulomb_maxwell_landau_relaxation_v1.pdf` (SHA-256 `ea68f1710f487884ba61a84453636c239626c92deaf2afb7a5cabe12f9e0bb98`) at **`2026-12-31 16:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b39633b404cc1020b2712138c8518bf428853aa5bb5897d030061fed3f3c42be`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `coulomb_maxwell_landau_relaxation_v1.pdf.ots` certifies `coulomb_maxwell_landau_relaxation_v1.pdf` (SHA-256 `ea68f1710f487884ba61a84453636c239626c92deaf2afb7a5cabe12f9e0bb98`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25839863
- **GitHub:** https://github.com/david44hello/paper_coulomb_maxwell_landau_relaxation/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25839863`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_coulomb_maxwell_landau_relaxation/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_coulomb_maxwell_landau_relaxation`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_coulomb_maxwell_landau_relaxation (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `coulomb_maxwell_landau_relaxation_v1.pdf` and `coulomb_maxwell_landau_relaxation_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
