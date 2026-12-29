# Cryptographic Timestamp Proof — paper_stellarator_bootstrap_confinement_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_stellarator_bootstrap_confinement_laws (v1)`
- **Proof Package Generated:** `2026-12-29 03:51:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `905a15c7d4546ff36cab1810fc4ec597fee04d7a0d7fa69d59e7263e618e8b03`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 03:51:26 UTC** (signed by DigiCert, serial `0xE10224B553990389C1DAEA91CCD5D293`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 03:51 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `stellarator_bootstrap_confinement_laws_v1.pdf` | 970,092 | `40fdd302d364359e1669093fd087283f860bbaa888b0db6842a1937d874b5bb6` |
| `stellarator_bootstrap_confinement_laws_v1.tex` | 212,083 | `6eea5a954d0e7adbc2acf2a94464f23e56c3d85331c7b439222f088d2964a6e1` |
| `stellarator_bootstrap_confinement_laws_v1_source.zip` | 179,632 | `83103e1e9aa9ef547d8febeda72886660ff21be1399e190404aac6dcb5444779` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `905a15c7d4546ff36cab1810fc4ec597fee04d7a0d7fa69d59e7263e618e8b03`) at **`2026-12-29 03:51:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `stellarator_bootstrap_confinement_laws_v1.pdf.tsr` certifies `stellarator_bootstrap_confinement_laws_v1.pdf` (SHA-256 `40fdd302d364359e1669093fd087283f860bbaa888b0db6842a1937d874b5bb6`) at **`2026-12-29 03:51:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `905a15c7d4546ff36cab1810fc4ec597fee04d7a0d7fa69d59e7263e618e8b03`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `stellarator_bootstrap_confinement_laws_v1.pdf.ots` certifies `stellarator_bootstrap_confinement_laws_v1.pdf` (SHA-256 `40fdd302d364359e1669093fd087283f860bbaa888b0db6842a1937d874b5bb6`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25737281
- **GitHub:** https://github.com/david44hello/paper_stellarator_bootstrap_confinement_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25737281`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_stellarator_bootstrap_confinement_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_stellarator_bootstrap_confinement_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_stellarator_bootstrap_confinement_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `stellarator_bootstrap_confinement_laws_v1.pdf` and `stellarator_bootstrap_confinement_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
