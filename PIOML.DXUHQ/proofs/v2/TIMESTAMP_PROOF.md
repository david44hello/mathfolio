# Cryptographic Timestamp Proof — paper_chebotarev-sato-tate-cm-pairs (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_chebotarev-sato-tate-cm-pairs (v2)`
- **Proof Package Generated:** `2026-12-23 11:00:58 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ce088275a401fac6aa8eb7732d881a9546409b8915fd74c97f9b6688d35144ac`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 11:00:56 UTC** (signed by DigiCert, serial `0x8B226739BF15B51415364CECF5353BC7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 11:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `chebotarev_sato_tate_v2_frozen.pdf` | 877,883 | `a38987e7786b93bfe75d81c829c9874ae578c7dcc48e79999f3ffb81a9dbd98e` |
| `chebotarev_sato_tate_v2.tex` | 111,384 | `1828b4fca28fbb7304c63278e4897ced9f9ee24b9b72f5be4372591b856a83d7` |
| `chebotarev_sato_tate_v2_source.zip` | 127,036 | `982520632aea5a6359c4c742f18f407779fd085a1d7385d83bdccca9bc421261` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ce088275a401fac6aa8eb7732d881a9546409b8915fd74c97f9b6688d35144ac`) at **`2026-12-23 11:00:56 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `chebotarev_sato_tate_v2_frozen.pdf.tsr` certifies `chebotarev_sato_tate_v2_frozen.pdf` (SHA-256 `a38987e7786b93bfe75d81c829c9874ae578c7dcc48e79999f3ffb81a9dbd98e`) at **`2026-12-23 11:00:56 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ce088275a401fac6aa8eb7732d881a9546409b8915fd74c97f9b6688d35144ac`) — **Pending Bitcoin confirmation — submitted 2026-12-23 11:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `chebotarev_sato_tate_v2_frozen.pdf.ots` certifies `chebotarev_sato_tate_v2_frozen.pdf` (SHA-256 `a38987e7786b93bfe75d81c829c9874ae578c7dcc48e79999f3ffb81a9dbd98e`) — **Pending Bitcoin confirmation — submitted 2026-12-23 11:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25562010
- **GitHub:** https://github.com/david44hello/paper_chebotarev-sato-tate-cm-pairs/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25562010`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_chebotarev-sato-tate-cm-pairs/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_chebotarev-sato-tate-cm-pairs`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `chebotarev_sato_tate_v2_frozen.pdf` and `chebotarev_sato_tate_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
