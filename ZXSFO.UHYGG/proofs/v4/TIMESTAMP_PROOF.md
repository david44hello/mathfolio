# Cryptographic Timestamp Proof — paper_random-matrix-averages-abelian-surfaces (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_random-matrix-averages-abelian-surfaces (v4)`
- **Proof Package Generated:** `2026-12-23 14:36:02 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2bee0074770044daebb899da1b7363ed60e863ccc88a67e906e17f790f6f317f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 14:36:00 UTC** (signed by DigiCert, serial `0xB9A726BF272D5BD7FDE322B926ECBCDB`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 14:36 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `random_matrix_averages_abelian_surfaces_v4_frozen.pdf` | 742,407 | `78fef4b064927ac4fde327e94b99d95cfa53b6dd38f4e42d0c15b1440ef82530` |
| `random_matrix_averages_abelian_surfaces_v4_source.zip` | 63,117 | `711ec5004fdc0f8e711cd8d8b7637cde4c176b2f809fe76675aa2f0293794621` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2bee0074770044daebb899da1b7363ed60e863ccc88a67e906e17f790f6f317f`) at **`2026-12-23 14:36:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `random_matrix_averages_abelian_surfaces_v4_frozen.pdf.tsr` certifies `random_matrix_averages_abelian_surfaces_v4_frozen.pdf` (SHA-256 `78fef4b064927ac4fde327e94b99d95cfa53b6dd38f4e42d0c15b1440ef82530`) at **`2026-12-23 14:36:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2bee0074770044daebb899da1b7363ed60e863ccc88a67e906e17f790f6f317f`) — **Pending Bitcoin confirmation — submitted 2026-12-23 14:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `random_matrix_averages_abelian_surfaces_v4_frozen.pdf.ots` certifies `random_matrix_averages_abelian_surfaces_v4_frozen.pdf` (SHA-256 `78fef4b064927ac4fde327e94b99d95cfa53b6dd38f4e42d0c15b1440ef82530`) — **Pending Bitcoin confirmation — submitted 2026-12-23 14:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25568524
- **GitHub:** https://github.com/david44hello/paper_random-matrix-averages-abelian-surfaces/tree/v4
- **Wayback Machine** (`https://zenodo.org/records/25568524`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_random-matrix-averages-abelian-surfaces/tree/v4`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_random-matrix-averages-abelian-surfaces`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `random_matrix_averages_abelian_surfaces_v4_frozen.pdf` and `random_matrix_averages_abelian_surfaces_v4_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
