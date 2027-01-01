# Cryptographic Timestamp Proof — paper_convex_fronts_hyperbolic_space (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_convex_fronts_hyperbolic_space (v1)`
- **Proof Package Generated:** `2027-01-01 02:20:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `291146bbebd92bbea4f1226946677a0836b7928b4e15f7421e1c3fe96982821b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 02:20:06 UTC** (signed by DigiCert, serial `0x73175F60D408D289304A895B85AE9F1A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 02:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `convex_fronts_hyperbolic_space_v1.pdf` | 533,996 | `cd8cd0979aefcfe55516e03de8a3f11130b91e29a24ae774cd33bfefe69068e8` |
| `convex_fronts_hyperbolic_space_v1.tex` | 91,780 | `def72794d07c022865fde206786a17d9f43e2fdf1c0129491720cefdfaa2e995` |
| `convex_fronts_hyperbolic_space_v1_source.zip` | 30,641 | `d9a81528bc7b3e28710038f068305c88b6146ff22ed171d4e520868a22252831` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `291146bbebd92bbea4f1226946677a0836b7928b4e15f7421e1c3fe96982821b`) at **`2027-01-01 02:20:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `convex_fronts_hyperbolic_space_v1.pdf.tsr` certifies `convex_fronts_hyperbolic_space_v1.pdf` (SHA-256 `cd8cd0979aefcfe55516e03de8a3f11130b91e29a24ae774cd33bfefe69068e8`) at **`2027-01-01 02:20:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `291146bbebd92bbea4f1226946677a0836b7928b4e15f7421e1c3fe96982821b`) — **Pending Bitcoin confirmation — submitted 2027-01-01 02:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `convex_fronts_hyperbolic_space_v1.pdf.ots` certifies `convex_fronts_hyperbolic_space_v1.pdf` (SHA-256 `cd8cd0979aefcfe55516e03de8a3f11130b91e29a24ae774cd33bfefe69068e8`) — **Pending Bitcoin confirmation — submitted 2027-01-01 02:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25856158
- **GitHub:** https://github.com/david44hello/paper_convex_fronts_hyperbolic_space/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25856158`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_convex_fronts_hyperbolic_space/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_convex_fronts_hyperbolic_space`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_convex_fronts_hyperbolic_space (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `convex_fronts_hyperbolic_space_v1.pdf` and `convex_fronts_hyperbolic_space_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
