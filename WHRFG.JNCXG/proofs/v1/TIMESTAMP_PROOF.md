# Cryptographic Timestamp Proof — paper_singleton_sections_affine_planes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_singleton_sections_affine_planes (v1)`
- **Proof Package Generated:** `2026-12-28 07:45:56 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0f950cb36a5dde983457434170a193ee0ee4e571ace84a80927225814ac154f8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 07:45:50 UTC** (signed by DigiCert, serial `0x53B3220576AABC4F57FE585E6C2D0B22`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 07:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `singleton_sections_affine_planes_v1.pdf` | 600,165 | `6d4eceb8dd792ac117c017341a3d6c979f29f11cd825d3934a1ae882464b4ccd` |
| `singleton_sections_affine_planes_v1.tex` | 113,481 | `4095f8005fbdb06f2b2877f19c7ed5f0170e07e8fcd86ab3e45f452bd569ea34` |
| `singleton_sections_affine_planes_v1_source.zip` | 37,834 | `fbcbd392552a386c3da3660a4cd7217a2dfe5fe3f61da070e8dba4dd97eda6d5` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0f950cb36a5dde983457434170a193ee0ee4e571ace84a80927225814ac154f8`) at **`2026-12-28 07:45:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `singleton_sections_affine_planes_v1.pdf.tsr` certifies `singleton_sections_affine_planes_v1.pdf` (SHA-256 `6d4eceb8dd792ac117c017341a3d6c979f29f11cd825d3934a1ae882464b4ccd`) at **`2026-12-28 07:45:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0f950cb36a5dde983457434170a193ee0ee4e571ace84a80927225814ac154f8`) — **Pending Bitcoin confirmation — submitted 2026-12-28 07:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `singleton_sections_affine_planes_v1.pdf.ots` certifies `singleton_sections_affine_planes_v1.pdf` (SHA-256 `6d4eceb8dd792ac117c017341a3d6c979f29f11cd825d3934a1ae882464b4ccd`) — **Pending Bitcoin confirmation — submitted 2026-12-28 07:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25705665
- **GitHub:** https://github.com/david44hello/paper_singleton_sections_affine_planes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25705665`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_singleton_sections_affine_planes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_singleton_sections_affine_planes`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `singleton_sections_affine_planes_v1.pdf` and `singleton_sections_affine_planes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
