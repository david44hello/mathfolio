# Cryptographic Timestamp Proof — paper_stationary_words_commuting_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_stationary_words_commuting_ergodic_averages (v1)`
- **Proof Package Generated:** `2026-12-31 16:25:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ccb110cd1617335839388d79b738bb182e1434f34434da825bef0d5f4390e175`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 16:25:06 UTC** (signed by DigiCert, serial `0x7D7DF844D0773D24FE4B78FFC1631F67`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 16:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `stationary_words_commuting_ergodic_averages_v1.pdf` | 957,185 | `92c3f7a8710b5364c6059deae6e45a0d7a04cb0f30deaca81e0a6571fcac5e3a` |
| `stationary_words_commuting_ergodic_averages_v1.tex` | 369,463 | `6b270434cb85a19db0af277faedb4861e4ec8c0a2d1e53b968ac25cbbe5e6f25` |
| `stationary_words_commuting_ergodic_averages_v1_source.zip` | 121,771 | `66e7cc9207629c2d0d68d73fbd61d417b0dd211bbb53458465111397e3fcc84a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ccb110cd1617335839388d79b738bb182e1434f34434da825bef0d5f4390e175`) at **`2026-12-31 16:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `stationary_words_commuting_ergodic_averages_v1.pdf.tsr` certifies `stationary_words_commuting_ergodic_averages_v1.pdf` (SHA-256 `92c3f7a8710b5364c6059deae6e45a0d7a04cb0f30deaca81e0a6571fcac5e3a`) at **`2026-12-31 16:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ccb110cd1617335839388d79b738bb182e1434f34434da825bef0d5f4390e175`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `stationary_words_commuting_ergodic_averages_v1.pdf.ots` certifies `stationary_words_commuting_ergodic_averages_v1.pdf` (SHA-256 `92c3f7a8710b5364c6059deae6e45a0d7a04cb0f30deaca81e0a6571fcac5e3a`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25839156
- **GitHub:** https://github.com/david44hello/paper_stationary_words_commuting_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25839156`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_stationary_words_commuting_ergodic_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_stationary_words_commuting_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_stationary_words_commuting_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `stationary_words_commuting_ergodic_averages_v1.pdf` and `stationary_words_commuting_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
