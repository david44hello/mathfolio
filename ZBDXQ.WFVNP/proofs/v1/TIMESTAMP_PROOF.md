# Cryptographic Timestamp Proof — paper_carlsson_const_deg_large_p (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_const_deg_large_p (v1)`
- **Proof Package Generated:** `2027-01-01 15:15:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5e0e64d5fe5899d09a8605ff4545dfcec35b6ce0471f29b481a6d3060ee4d546`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 15:15:08 UTC** (signed by DigiCert, serial `0xBD159D3BFF52A6F5F8784B69B1A1256D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 15:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_const_deg_large_p_v1.pdf` | 653,511 | `e067ffc93670ab66b4fb556a7c2fc0a06e23274f798e08d488497985466704f7` |
| `carlsson_const_deg_large_p_v1.tex` | 96,294 | `762aa603c9401ff7d06ae255ff512ea44d926e00f2914e6ba84f0b031fdf7ef5` |
| `carlsson_const_deg_large_p_v1_source.zip` | 28,334 | `84f1a839909cf59526f2feabaa8677eaed069a3ca26a8a53a4b4b90ecf95d3d0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5e0e64d5fe5899d09a8605ff4545dfcec35b6ce0471f29b481a6d3060ee4d546`) at **`2027-01-01 15:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_const_deg_large_p_v1.pdf.tsr` certifies `carlsson_const_deg_large_p_v1.pdf` (SHA-256 `e067ffc93670ab66b4fb556a7c2fc0a06e23274f798e08d488497985466704f7`) at **`2027-01-01 15:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5e0e64d5fe5899d09a8605ff4545dfcec35b6ce0471f29b481a6d3060ee4d546`) — **Pending Bitcoin confirmation — submitted 2027-01-01 15:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_const_deg_large_p_v1.pdf.ots` certifies `carlsson_const_deg_large_p_v1.pdf` (SHA-256 `e067ffc93670ab66b4fb556a7c2fc0a06e23274f798e08d488497985466704f7`) — **Pending Bitcoin confirmation — submitted 2027-01-01 15:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25869366
- **GitHub:** https://github.com/david44hello/paper_carlsson_const_deg_large_p/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25869366`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_const_deg_large_p/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_const_deg_large_p`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_const_deg_large_p (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_const_deg_large_p_v1.pdf` and `carlsson_const_deg_large_p_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
