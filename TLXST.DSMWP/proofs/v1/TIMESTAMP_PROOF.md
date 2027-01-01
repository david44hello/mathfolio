# Cryptographic Timestamp Proof — paper_free_group_spherical_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_free_group_spherical_peeling (v1)`
- **Proof Package Generated:** `2027-01-01 13:25:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `86a893a27c16e0ae563d3a8e561882b61ebd690b0c0d5bc4964231762bfb9bef`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 13:25:07 UTC** (signed by DigiCert, serial `0xBD8193959A04F3B3EC46502709CE1AA0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 13:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `free_group_spherical_peeling_v1.pdf` | 623,359 | `0ffff1fa23ff56e8332102112e69d3e671d3c5e5e703c5b020a68567be9a7ac2` |
| `free_group_spherical_peeling_v1.tex` | 92,945 | `4b6731d2aec483fc2ef0621ecc46dd3dc45cfbd00ed110cb2f39736d227b22cb` |
| `free_group_spherical_peeling_v1_source.zip` | 29,114 | `51584ac398e89a7d623168a60d15ba6365e7066546310f34ee73249ac52388f0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `86a893a27c16e0ae563d3a8e561882b61ebd690b0c0d5bc4964231762bfb9bef`) at **`2027-01-01 13:25:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `free_group_spherical_peeling_v1.pdf.tsr` certifies `free_group_spherical_peeling_v1.pdf` (SHA-256 `0ffff1fa23ff56e8332102112e69d3e671d3c5e5e703c5b020a68567be9a7ac2`) at **`2027-01-01 13:25:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `86a893a27c16e0ae563d3a8e561882b61ebd690b0c0d5bc4964231762bfb9bef`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `free_group_spherical_peeling_v1.pdf.ots` certifies `free_group_spherical_peeling_v1.pdf` (SHA-256 `0ffff1fa23ff56e8332102112e69d3e671d3c5e5e703c5b020a68567be9a7ac2`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25867437
- **GitHub:** https://github.com/david44hello/paper_free_group_spherical_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25867437`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_free_group_spherical_peeling/tree/v1`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_free_group_spherical_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_free_group_spherical_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `free_group_spherical_peeling_v1.pdf` and `free_group_spherical_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
