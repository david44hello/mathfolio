# Cryptographic Timestamp Proof — paper_polya_ball_sections (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_ball_sections (v3)`
- **Proof Package Generated:** `2026-12-27 07:13:19 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `aba5a0dcc7031c32d246306126bae097d5ae349768c48ac9a3363d0ba14ca35b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 07:13:13 UTC** (signed by DigiCert, serial `0xACFA8103E9E7D73B2CB29FEEF98A12C7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 07:13 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_ball_sections_v3.pdf` | 635,687 | `3d4072bd8ef560ddc4765b150ca864e182feddf9eefc351956703cf71f1fcfa8` |
| `polya_ball_sections_v3.tex` | 144,088 | `7a37823e881c9521ff4707c5a37e6976de9000204e0a9e33f7477de0c22932ba` |
| `polya_ball_sections_v3_source.zip` | 51,028 | `f6ac565396355d6320a163d7493a9e57b8890d84bdb47a851688207f3df49e71` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `aba5a0dcc7031c32d246306126bae097d5ae349768c48ac9a3363d0ba14ca35b`) at **`2026-12-27 07:13:13 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_ball_sections_v3.pdf.tsr` certifies `polya_ball_sections_v3.pdf` (SHA-256 `3d4072bd8ef560ddc4765b150ca864e182feddf9eefc351956703cf71f1fcfa8`) at **`2026-12-27 07:13:13 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `aba5a0dcc7031c32d246306126bae097d5ae349768c48ac9a3363d0ba14ca35b`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:13 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polya_ball_sections_v3.pdf.ots` certifies `polya_ball_sections_v3.pdf` (SHA-256 `3d4072bd8ef560ddc4765b150ca864e182feddf9eefc351956703cf71f1fcfa8`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:13 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_polya_ball_sections/releases/tag/v3
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_ball_sections/releases/tag/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_ball_sections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_ball_sections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_ball_sections_v3.pdf` and `polya_ball_sections_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
