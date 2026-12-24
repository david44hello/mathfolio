# Cryptographic Timestamp Proof — paper_hubbard-model-coulomb-patterns (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-coulomb-patterns (v1)`
- **Proof Package Generated:** `2026-12-24 14:25:16 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `501750d318cba17d1531c5d5c16ea406271ec603f184ae7a31586d63de374342`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 14:25:11 UTC** (signed by DigiCert, serial `0x12C342B4483CF1A95AF2758268FEE175`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 14:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_coulomb_patterns_v1.pdf` | 511,675 | `edc7f44b2c3c79b2f114b92b1e062343770abb47798aaaf8652959725ea36dec` |
| `hubbard_model_coulomb_patterns_v1.tex` | 75,414 | `35fd5ebcbeb8ec3cdecb6a4e2bdf5cc849f0bc5dbea548c2fc18412fe873c0d8` |
| `hubbard_model_coulomb_patterns_v1_source.zip` | 23,513 | `db1b8343e88ca08d91972cfe56cea2c1e11b47e5db36bda5644ffd83620f6aa7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `501750d318cba17d1531c5d5c16ea406271ec603f184ae7a31586d63de374342`) at **`2026-12-24 14:25:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_coulomb_patterns_v1.pdf.tsr` certifies `hubbard_model_coulomb_patterns_v1.pdf` (SHA-256 `edc7f44b2c3c79b2f114b92b1e062343770abb47798aaaf8652959725ea36dec`) at **`2026-12-24 14:25:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `501750d318cba17d1531c5d5c16ea406271ec603f184ae7a31586d63de374342`) — **Pending Bitcoin confirmation — submitted 2026-12-24 14:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_coulomb_patterns_v1.pdf.ots` certifies `hubbard_model_coulomb_patterns_v1.pdf` (SHA-256 `edc7f44b2c3c79b2f114b92b1e062343770abb47798aaaf8652959725ea36dec`) — **Pending Bitcoin confirmation — submitted 2026-12-24 14:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25603733
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-coulomb-patterns/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25603733`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-coulomb-patterns/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-coulomb-patterns`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-coulomb-patterns (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_coulomb_patterns_v1.pdf` and `hubbard_model_coulomb_patterns_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
