# Cryptographic Timestamp Proof — paper_hard_sphere_boltzmann_relaxation (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_sphere_boltzmann_relaxation (v1)`
- **Proof Package Generated:** `2026-12-29 20:40:43 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `65e799be95dad1905edab794cd20f9268bfd24da3c266a7fec4dba73714dde33`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 20:40:36 UTC** (signed by DigiCert, serial `0x44E7B6FB4917360C490EC4A5E5BC7549`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 20:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hard_sphere_boltzmann_relaxation_v1.pdf` | 569,663 | `0e467410838a25187b43c74ce9f09f35184d069701456dbe2802521f93b27348` |
| `hard_sphere_boltzmann_relaxation_v1.tex` | 94,206 | `7f54f5e4ccea191939afc67612ae827e587d1a70e9e8310bbbfaff8881753a6d` |
| `hard_sphere_boltzmann_relaxation_v1_source.zip` | 31,892 | `cec739b8975e615261f2229fadaad9d0cd6921fb5ceb35a2b2831c5c14bea61c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `65e799be95dad1905edab794cd20f9268bfd24da3c266a7fec4dba73714dde33`) at **`2026-12-29 20:40:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hard_sphere_boltzmann_relaxation_v1.pdf.tsr` certifies `hard_sphere_boltzmann_relaxation_v1.pdf` (SHA-256 `0e467410838a25187b43c74ce9f09f35184d069701456dbe2802521f93b27348`) at **`2026-12-29 20:40:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `65e799be95dad1905edab794cd20f9268bfd24da3c266a7fec4dba73714dde33`) — **Pending Bitcoin confirmation — submitted 2026-12-29 20:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hard_sphere_boltzmann_relaxation_v1.pdf.ots` certifies `hard_sphere_boltzmann_relaxation_v1.pdf` (SHA-256 `0e467410838a25187b43c74ce9f09f35184d069701456dbe2802521f93b27348`) — **Pending Bitcoin confirmation — submitted 2026-12-29 20:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25767900
- **GitHub:** https://github.com/david44hello/paper_hard_sphere_boltzmann_relaxation/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25767900`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_sphere_boltzmann_relaxation/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_sphere_boltzmann_relaxation`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_sphere_boltzmann_relaxation (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hard_sphere_boltzmann_relaxation_v1.pdf` and `hard_sphere_boltzmann_relaxation_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
