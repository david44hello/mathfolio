# Cryptographic Timestamp Proof — paper_ergodic_tube_entanglement_entropy (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ergodic_tube_entanglement_entropy (v1)`
- **Proof Package Generated:** `2026-12-27 11:05:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `80b8730244b6db072267ec81f0ec0f1800ff0690fe18a26cc51b3e2bb95ca78c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 11:05:22 UTC** (signed by DigiCert, serial `0x23BF87408130260B64AD2EE569E8B363`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 11:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ergodic_tube_entanglement_entropy_v1.pdf` | 502,940 | `3666dbd02f26b733d34c6c2930480ddc71b1decb65c9cc0ce96cb4199c7b1bf6` |
| `ergodic_tube_entanglement_entropy_v1.tex` | 84,584 | `0ff48ba3cf9bb0a1d9719fa76e253fb91aec3f4ea65d04df6ff5cdfd925e14a8` |
| `ergodic_tube_entanglement_entropy_v1_source.zip` | 30,292 | `e91b583d0e1f63a052d8393c0593ae2d797f9e2e81d167dbaa066d24dee8542c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `80b8730244b6db072267ec81f0ec0f1800ff0690fe18a26cc51b3e2bb95ca78c`) at **`2026-12-27 11:05:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ergodic_tube_entanglement_entropy_v1.pdf.tsr` certifies `ergodic_tube_entanglement_entropy_v1.pdf` (SHA-256 `3666dbd02f26b733d34c6c2930480ddc71b1decb65c9cc0ce96cb4199c7b1bf6`) at **`2026-12-27 11:05:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `80b8730244b6db072267ec81f0ec0f1800ff0690fe18a26cc51b3e2bb95ca78c`) — **Pending Bitcoin confirmation — submitted 2026-12-27 11:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ergodic_tube_entanglement_entropy_v1.pdf.ots` certifies `ergodic_tube_entanglement_entropy_v1.pdf` (SHA-256 `3666dbd02f26b733d34c6c2930480ddc71b1decb65c9cc0ce96cb4199c7b1bf6`) — **Pending Bitcoin confirmation — submitted 2026-12-27 11:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25683811
- **GitHub:** https://github.com/david44hello/paper_ergodic_tube_entanglement_entropy/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25683811`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_ergodic_tube_entanglement_entropy/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_ergodic_tube_entanglement_entropy`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_ergodic_tube_entanglement_entropy (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ergodic_tube_entanglement_entropy_v1.pdf` and `ergodic_tube_entanglement_entropy_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
