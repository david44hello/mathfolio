# Cryptographic Timestamp Proof — paper_random_intersections_cube_conjecture (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_random_intersections_cube_conjecture (v2)`
- **Proof Package Generated:** `2026-12-27 18:55:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `26aa0ff73300f3ce94b4cd30e18a1fee4725e3484e2524ab2beb290b704c4c69`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 18:55:28 UTC** (signed by DigiCert, serial `0x36C85862314D334EC7283617D87DBA0E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 18:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `random_intersections_cube_conjecture_v2.pdf` | 558,954 | `005bc94a2607eb1a201943588eb1c245e1608134992b7b17337c4f1e44cc4383` |
| `random_intersections_cube_conjecture_v2.tex` | 101,519 | `db6a370e1763ce61d9c902c9d2707e37338c0104f391357fb8db30919bf976af` |
| `random_intersections_cube_conjecture_v2_source.zip` | 35,711 | `d6a1087179fa42d130c4b20acc1035095a21196f2dca9e928efa2e47b716b979` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `26aa0ff73300f3ce94b4cd30e18a1fee4725e3484e2524ab2beb290b704c4c69`) at **`2026-12-27 18:55:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `random_intersections_cube_conjecture_v2.pdf.tsr` certifies `random_intersections_cube_conjecture_v2.pdf` (SHA-256 `005bc94a2607eb1a201943588eb1c245e1608134992b7b17337c4f1e44cc4383`) at **`2026-12-27 18:55:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `26aa0ff73300f3ce94b4cd30e18a1fee4725e3484e2524ab2beb290b704c4c69`) — **Pending Bitcoin confirmation — submitted 2026-12-27 18:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `random_intersections_cube_conjecture_v2.pdf.ots` certifies `random_intersections_cube_conjecture_v2.pdf` (SHA-256 `005bc94a2607eb1a201943588eb1c245e1608134992b7b17337c4f1e44cc4383`) — **Pending Bitcoin confirmation — submitted 2026-12-27 18:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25695130
- **GitHub:** https://github.com/david44hello/paper_random_intersections_cube_conjecture/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25695130`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_random_intersections_cube_conjecture/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_random_intersections_cube_conjecture`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_random_intersections_cube_conjecture (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `random_intersections_cube_conjecture_v2.pdf` and `random_intersections_cube_conjecture_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
