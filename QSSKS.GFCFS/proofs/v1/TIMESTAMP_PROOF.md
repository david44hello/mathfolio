# Cryptographic Timestamp Proof — paper_round_quantum_drops (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_round_quantum_drops (v1)`
- **Proof Package Generated:** `2026-12-26 16:15:36 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f6f28da7d095368af78b5886ee0effc93f97c5da4356403bcfa9046e6fe5cb5a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 16:15:30 UTC** (signed by DigiCert, serial `0x396275A450FA0E22F1DE192D19F6A34B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 16:15 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `round_quantum_drops_v1.pdf` | 537,485 | `135dd865460bcca967459e06cc0701384ade755f7422696749c17d988cfa97c1` |
| `round_quantum_drops_v1.tex` | 102,278 | `4f9fa5f2ed2a3838ed48ac824cd788ca1f892c7f0bf4ac0dc66f0c1675e61ac1` |
| `round_quantum_drops_v1_source.zip` | 31,751 | `1a10eddf717a56f5352a5e6c0009d4e86086d98d4dde86cae97e40b7b5f6c276` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f6f28da7d095368af78b5886ee0effc93f97c5da4356403bcfa9046e6fe5cb5a`) at **`2026-12-26 16:15:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `round_quantum_drops_v1.pdf.tsr` certifies `round_quantum_drops_v1.pdf` (SHA-256 `135dd865460bcca967459e06cc0701384ade755f7422696749c17d988cfa97c1`) at **`2026-12-26 16:15:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f6f28da7d095368af78b5886ee0effc93f97c5da4356403bcfa9046e6fe5cb5a`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `round_quantum_drops_v1.pdf.ots` certifies `round_quantum_drops_v1.pdf` (SHA-256 `135dd865460bcca967459e06cc0701384ade755f7422696749c17d988cfa97c1`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25661063
- **GitHub:** https://github.com/david44hello/paper_round_quantum_drops/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25661063`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_round_quantum_drops/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_round_quantum_drops`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_round_quantum_drops (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `round_quantum_drops_v1.pdf` and `round_quantum_drops_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
