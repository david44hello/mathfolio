# Cryptographic Timestamp Proof — paper_viterbo_inequality_parallelotopes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_viterbo_inequality_parallelotopes (v1)`
- **Proof Package Generated:** `2026-12-27 01:55:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `66155f2a3c35656961cf1f7efdba78f18ff8006b1a9dc3403abb5ce8c742fb70`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 01:55:19 UTC** (signed by DigiCert, serial `0xBBA95E9AF385594499D2E2470716751F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 01:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `viterbo_parallelotopes_v1.pdf` | 358,430 | `ef40cf97720b7ea97b1204d47d673a4efc5e82990ee0e08244209bf1e2f2ae0f` |
| `viterbo_parallelotopes_v1.tex` | 22,618 | `96e8b639a857fe30890b190a1589e2a99ef708f6baa4c9aaf46f1ef1181c1b14` |
| `viterbo_parallelotopes_v1_source.zip` | 9,009 | `157e4cc709630a21f4632e9a404672dcf3e1f94285813d037780a7a9cac2fa66` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `66155f2a3c35656961cf1f7efdba78f18ff8006b1a9dc3403abb5ce8c742fb70`) at **`2026-12-27 01:55:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `viterbo_parallelotopes_v1.pdf.tsr` certifies `viterbo_parallelotopes_v1.pdf` (SHA-256 `ef40cf97720b7ea97b1204d47d673a4efc5e82990ee0e08244209bf1e2f2ae0f`) at **`2026-12-27 01:55:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `66155f2a3c35656961cf1f7efdba78f18ff8006b1a9dc3403abb5ce8c742fb70`) — **Pending Bitcoin confirmation — submitted 2026-12-27 01:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `viterbo_parallelotopes_v1.pdf.ots` certifies `viterbo_parallelotopes_v1.pdf` (SHA-256 `ef40cf97720b7ea97b1204d47d673a4efc5e82990ee0e08244209bf1e2f2ae0f`) — **Pending Bitcoin confirmation — submitted 2026-12-27 01:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25672656
- **GitHub:** https://github.com/david44hello/paper_viterbo_inequality_parallelotopes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25672656`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_viterbo_inequality_parallelotopes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_viterbo_inequality_parallelotopes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_viterbo_inequality_parallelotopes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `viterbo_parallelotopes_v1.pdf` and `viterbo_parallelotopes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
