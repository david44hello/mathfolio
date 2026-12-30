# Cryptographic Timestamp Proof — paper_rohrlich-2013-density-question (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_rohrlich-2013-density-question (v3)`
- **Proof Package Generated:** `2026-12-30 22:30:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e482d53555ba93b0b7561abc6446c7c5c3ab02604d0c8386fc49bce0e3b1695c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 22:30:09 UTC** (signed by DigiCert, serial `0xED5FCBE6FE6D30C9008A8D72C689155B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 22:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `rohrlich_density_question_v3.pdf` | 789,014 | `6cc2a30b5763176c35127d2473c7e0685711a04261a5c5fb0f623f0ac08daf13` |
| `rohrlich_density_question_v3.tex` | 130,523 | `04fb7a17082ba623b3e3e112891fcbf2e1e9450f37373ad633913c78eb46cacc` |
| `rohrlich_density_question_v3_source.zip` | 41,468 | `d06226c0c8c92469dc5e1659178c99c1a8618c71d63fb437814b3a1ce6129e21` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e482d53555ba93b0b7561abc6446c7c5c3ab02604d0c8386fc49bce0e3b1695c`) at **`2026-12-30 22:30:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `rohrlich_density_question_v3.pdf.tsr` certifies `rohrlich_density_question_v3.pdf` (SHA-256 `6cc2a30b5763176c35127d2473c7e0685711a04261a5c5fb0f623f0ac08daf13`) at **`2026-12-30 22:30:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e482d53555ba93b0b7561abc6446c7c5c3ab02604d0c8386fc49bce0e3b1695c`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `rohrlich_density_question_v3.pdf.ots` certifies `rohrlich_density_question_v3.pdf` (SHA-256 `6cc2a30b5763176c35127d2473c7e0685711a04261a5c5fb0f623f0ac08daf13`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811700
- **GitHub:** https://github.com/david44hello/paper_rohrlich-2013-density-question/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811700`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_rohrlich-2013-density-question/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_rohrlich-2013-density-question`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_rohrlich-2013-density-question (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `rohrlich_density_question_v3.pdf` and `rohrlich_density_question_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
