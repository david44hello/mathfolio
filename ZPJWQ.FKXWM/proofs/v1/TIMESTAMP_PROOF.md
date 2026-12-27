# Cryptographic Timestamp Proof — paper_acoustic_radiation_law (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_acoustic_radiation_law (v1)`
- **Proof Package Generated:** `2026-12-27 20:15:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `44480d93d7f0937836b46f6f51772e0fb6f6f79f02836f7666d0adceeda3235a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 20:15:27 UTC** (signed by DigiCert, serial `0x455F480C1D8472E6B22D601DE5EAA892`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 20:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `acoustic_radiation_law_v1.pdf` | 1,076,435 | `0bd3f8b96ddeb6622c62df898c58318d5a326daad9d2c9fd4a9d4786634eaf18` |
| `acoustic_radiation_law_v1.tex` | 203,573 | `ab479fe09e7fe8e77263f3f0561c3bc513b884d739a5d3be7e830b37e4af57f2` |
| `acoustic_radiation_law_v1_source.zip` | 244,505 | `5a45edad6dbd6498353a756d4bd6acccd3cf1b049c5738c50919b4b9159c0e9f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `44480d93d7f0937836b46f6f51772e0fb6f6f79f02836f7666d0adceeda3235a`) at **`2026-12-27 20:15:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `acoustic_radiation_law_v1.pdf.tsr` certifies `acoustic_radiation_law_v1.pdf` (SHA-256 `0bd3f8b96ddeb6622c62df898c58318d5a326daad9d2c9fd4a9d4786634eaf18`) at **`2026-12-27 20:15:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `44480d93d7f0937836b46f6f51772e0fb6f6f79f02836f7666d0adceeda3235a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 20:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `acoustic_radiation_law_v1.pdf.ots` certifies `acoustic_radiation_law_v1.pdf` (SHA-256 `0bd3f8b96ddeb6622c62df898c58318d5a326daad9d2c9fd4a9d4786634eaf18`) — **Pending Bitcoin confirmation — submitted 2026-12-27 20:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25696529
- **GitHub:** https://github.com/david44hello/paper_acoustic_radiation_law/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25696529`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_acoustic_radiation_law/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_acoustic_radiation_law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_acoustic_radiation_law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `acoustic_radiation_law_v1.pdf` and `acoustic_radiation_law_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
