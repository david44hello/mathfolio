# Cryptographic Timestamp Proof — paper_hubbard-model-coulomb-droplets (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-coulomb-droplets (v1)`
- **Proof Package Generated:** `2026-12-24 13:42:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `026829a00fe231dfa4aa5b9ebd1dc5512c0c63bbdee11eeb0f3963ce778c17d6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 13:42:14 UTC** (signed by DigiCert, serial `0x8A5802287167DEA44A3DC50905D9C49F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 13:42 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_coulomb_droplets_v1.pdf` | 552,792 | `83a70688ba3391008716b2f3c4eb007408d4c184c64b1c7475070ad6066e5ca5` |
| `hubbard_model_coulomb_droplets_v1.tex` | 99,181 | `a0dba97379cd06c1891ca1a08df35a3515c62a2f7de42a9b26f219a631aaaeee` |
| `hubbard_model_coulomb_droplets_v1_source.zip` | 30,893 | `22e95ae24595c62ec2eeb7749ba0f7acfd51aabf9220c7861df0618436a56995` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `026829a00fe231dfa4aa5b9ebd1dc5512c0c63bbdee11eeb0f3963ce778c17d6`) at **`2026-12-24 13:42:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_coulomb_droplets_v1.pdf.tsr` certifies `hubbard_model_coulomb_droplets_v1.pdf` (SHA-256 `83a70688ba3391008716b2f3c4eb007408d4c184c64b1c7475070ad6066e5ca5`) at **`2026-12-24 13:42:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `026829a00fe231dfa4aa5b9ebd1dc5512c0c63bbdee11eeb0f3963ce778c17d6`) — **Pending Bitcoin confirmation — submitted 2026-12-24 13:42 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_coulomb_droplets_v1.pdf.ots` certifies `hubbard_model_coulomb_droplets_v1.pdf` (SHA-256 `83a70688ba3391008716b2f3c4eb007408d4c184c64b1c7475070ad6066e5ca5`) — **Pending Bitcoin confirmation — submitted 2026-12-24 13:42 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25602601
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-coulomb-droplets/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25602601`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-coulomb-droplets/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-coulomb-droplets`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_coulomb_droplets_v1.pdf` and `hubbard_model_coulomb_droplets_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
