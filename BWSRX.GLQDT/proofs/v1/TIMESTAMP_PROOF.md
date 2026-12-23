# Cryptographic Timestamp Proof — paper_sharp-index-bound-minimal-surfaces-boundary (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_sharp-index-bound-minimal-surfaces-boundary (v1)`
- **Proof Package Generated:** `2026-12-23 19:21:58 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5d46afbcc70aceba0d9ddb849540c76e7c5bd73ccbc9ff546267bc7854809af9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 19:21:57 UTC** (signed by DigiCert, serial `0x8F929D69DAEC6187143AD628B221C5C3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 19:21 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `sharp_index_bound_minimal_surfaces_boundary_v1.pdf` | 551,659 | `40d44b68e21435009358ac865071dbfa467b0d50298cf90eb6d3d533d3c95229` |
| `sharp_index_bound_minimal_surfaces_boundary_v1.tex` | 60,238 | `b7b4c2f9c33bb367fc2bfa8fb03c64ade8cb9d1127b9157aa6972e8022ca0620` |
| `sharp_index_bound_minimal_surfaces_boundary_v1_source.zip` | 20,317 | `82e12d69518631aa2e6e77b7171ff8aa76ee2c5661f356caf0309b3f70c7b593` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5d46afbcc70aceba0d9ddb849540c76e7c5bd73ccbc9ff546267bc7854809af9`) at **`2026-12-23 19:21:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `sharp_index_bound_minimal_surfaces_boundary_v1.pdf.tsr` certifies `sharp_index_bound_minimal_surfaces_boundary_v1.pdf` (SHA-256 `40d44b68e21435009358ac865071dbfa467b0d50298cf90eb6d3d533d3c95229`) at **`2026-12-23 19:21:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5d46afbcc70aceba0d9ddb849540c76e7c5bd73ccbc9ff546267bc7854809af9`) — **Pending Bitcoin confirmation — submitted 2026-12-23 19:21 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `sharp_index_bound_minimal_surfaces_boundary_v1.pdf.ots` certifies `sharp_index_bound_minimal_surfaces_boundary_v1.pdf` (SHA-256 `40d44b68e21435009358ac865071dbfa467b0d50298cf90eb6d3d533d3c95229`) — **Pending Bitcoin confirmation — submitted 2026-12-23 19:21 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25578181
- **GitHub:** https://github.com/david44hello/paper_sharp-index-bound-minimal-surfaces-boundary/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25578181`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_sharp-index-bound-minimal-surfaces-boundary/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_sharp-index-bound-minimal-surfaces-boundary`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_sharp-index-bound-minimal-surfaces-boundary (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `sharp_index_bound_minimal_surfaces_boundary_v1.pdf` and `sharp_index_bound_minimal_surfaces_boundary_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
