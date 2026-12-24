# Cryptographic Timestamp Proof — paper_hubbard-model-coulomb-patterns-at-small-positive-temperature (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-coulomb-patterns-at-small-positive-temperature (v1)`
- **Proof Package Generated:** `2026-12-24 16:00:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `216f30b07a07ac3ffc74df99d508eb840f6f7f7abca57a3258905f8c1543e033`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 16:00:24 UTC** (signed by DigiCert, serial `0x492F81B70B2397AF92A196912C675421`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 16:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_coulomb_patterns_small_positive_temperature_v1.pdf` | 566,544 | `20ca3f7237075b1beda3d20c80b7d50d9a84a94ff5c10267dc90c5aac13ff068` |
| `hubbard_model_coulomb_patterns_small_positive_temperature_v1.tex` | 99,286 | `56b4b47b8f3af90bf855e74d5c6c09abcb59254b831aa73dcca66b9c4b1876c0` |
| `hubbard_model_coulomb_patterns_small_positive_temperature_v1_source.zip` | 30,244 | `c1d8c68e66b9a73440231962c28c34a5dd7cb6f1cdaff76388f974e0fcc6bcc1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `216f30b07a07ac3ffc74df99d508eb840f6f7f7abca57a3258905f8c1543e033`) at **`2026-12-24 16:00:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_coulomb_patterns_small_positive_temperature_v1.pdf.tsr` certifies `hubbard_model_coulomb_patterns_small_positive_temperature_v1.pdf` (SHA-256 `20ca3f7237075b1beda3d20c80b7d50d9a84a94ff5c10267dc90c5aac13ff068`) at **`2026-12-24 16:00:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `216f30b07a07ac3ffc74df99d508eb840f6f7f7abca57a3258905f8c1543e033`) — **Pending Bitcoin confirmation — submitted 2026-12-24 16:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_coulomb_patterns_small_positive_temperature_v1.pdf.ots` certifies `hubbard_model_coulomb_patterns_small_positive_temperature_v1.pdf` (SHA-256 `20ca3f7237075b1beda3d20c80b7d50d9a84a94ff5c10267dc90c5aac13ff068`) — **Pending Bitcoin confirmation — submitted 2026-12-24 16:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25605802
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-coulomb-patterns-at-small-positive-temperature/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25605802`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-coulomb-patterns-at-small-positive-temperature/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-coulomb-patterns-at-small-positive-temperature`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-coulomb-patterns-at-small-positive-temperature (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_coulomb_patterns_small_positive_temperature_v1.pdf` and `hubbard_model_coulomb_patterns_small_positive_temperature_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
