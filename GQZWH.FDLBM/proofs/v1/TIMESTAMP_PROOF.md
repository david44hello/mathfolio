# Cryptographic Timestamp Proof — paper_random_intersections_cube_conjecture (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_random_intersections_cube_conjecture (v1)`
- **Proof Package Generated:** `2026-12-27 18:21:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6e0825ad15c631fbef5fb40bb6eea3837a2b8c8f44a86137b4a6b970a2cbd549`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 18:21:32 UTC** (signed by DigiCert, serial `0xCFC874EAA48306772696D37F8994B296`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 18:21 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `random_intersections_cube_conjecture_v1.pdf` | 394,924 | `113195dc05a0c7ea7b743161f808847d071fecb178b4d92f60fa01a8830590dc` |
| `random_intersections_cube_conjecture_v1.tex` | 32,000 | `89e41245253c752ea3f785dcc8a2ada2593d2fe76b546ebbaedd12200739ad85` |
| `random_intersections_cube_conjecture_v1_source.zip` | 12,712 | `b14bb606eb4fbd7be198f8d903173f32df010b739db73b63dab03815bce807e2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6e0825ad15c631fbef5fb40bb6eea3837a2b8c8f44a86137b4a6b970a2cbd549`) at **`2026-12-27 18:21:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `random_intersections_cube_conjecture_v1.pdf.tsr` certifies `random_intersections_cube_conjecture_v1.pdf` (SHA-256 `113195dc05a0c7ea7b743161f808847d071fecb178b4d92f60fa01a8830590dc`) at **`2026-12-27 18:21:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6e0825ad15c631fbef5fb40bb6eea3837a2b8c8f44a86137b4a6b970a2cbd549`) — **Pending Bitcoin confirmation — submitted 2026-12-27 18:21 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `random_intersections_cube_conjecture_v1.pdf.ots` certifies `random_intersections_cube_conjecture_v1.pdf` (SHA-256 `113195dc05a0c7ea7b743161f808847d071fecb178b4d92f60fa01a8830590dc`) — **Pending Bitcoin confirmation — submitted 2026-12-27 18:21 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25694151
- **GitHub:** https://github.com/david44hello/paper_random_intersections_cube_conjecture/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25694151`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_random_intersections_cube_conjecture/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_random_intersections_cube_conjecture`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_random_intersections_cube_conjecture (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `random_intersections_cube_conjecture_v1.pdf` and `random_intersections_cube_conjecture_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
