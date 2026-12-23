# Cryptographic Timestamp Proof — paper_oka-surfaces-complete (v5)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_oka-surfaces-complete (v5)`
- **Proof Package Generated:** `2026-12-23 22:20:22 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f6a1cc89828d05eb9ab713b6de95d7720456bfe5ba699500542a81f8aacd7d75`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 22:20:17 UTC** (signed by DigiCert, serial `0xF8BBCFEAB8FF14D23732A97568D894EE`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 22:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `oka_surfaces_complete_v5.pdf` | 718,014 | `79bd1111c309299ac2c3712de909243c45e6d415cfea847f242068fc0fd29075` |
| `oka_surfaces_complete_v5.tex` | 133,126 | `84f361ba989447f40e8c7b422f21374d6f4c9c486c7e66e4e82cd72aee54a4e5` |
| `oka_surfaces_complete_v5_source.zip` | 40,357 | `a6d561754468938ae097f493aba66c547e3e12c2501dce74f0dfa816b48fe5ce` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f6a1cc89828d05eb9ab713b6de95d7720456bfe5ba699500542a81f8aacd7d75`) at **`2026-12-23 22:20:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `oka_surfaces_complete_v5.pdf.tsr` certifies `oka_surfaces_complete_v5.pdf` (SHA-256 `79bd1111c309299ac2c3712de909243c45e6d415cfea847f242068fc0fd29075`) at **`2026-12-23 22:20:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f6a1cc89828d05eb9ab713b6de95d7720456bfe5ba699500542a81f8aacd7d75`) — **Pending Bitcoin confirmation — submitted 2026-12-23 22:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `oka_surfaces_complete_v5.pdf.ots` certifies `oka_surfaces_complete_v5.pdf` (SHA-256 `79bd1111c309299ac2c3712de909243c45e6d415cfea847f242068fc0fd29075`) — **Pending Bitcoin confirmation — submitted 2026-12-23 22:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25582435
- **GitHub:** https://github.com/david44hello/paper_oka-surfaces-complete/tree/v5
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25582435`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_oka-surfaces-complete/tree/v5`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_oka-surfaces-complete`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_oka-surfaces-complete (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `oka_surfaces_complete_v5.pdf` and `oka_surfaces_complete_v5.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
