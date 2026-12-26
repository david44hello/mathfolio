# Cryptographic Timestamp Proof — paper_meissner_flux_repulsive_hubbard (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_meissner_flux_repulsive_hubbard (v1)`
- **Proof Package Generated:** `2026-12-26 07:55:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `939771a627277c3f2b9b7073dded15afe120426185004a647396c8a454612049`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 07:55:23 UTC** (signed by DigiCert, serial `0xA63A055920DEFC211EC985941951FF8A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 07:55 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `meissner_flux_repulsive_hubbard_v1.pdf` | 776,509 | `46dd4928df049abcf2b131831ace0be6f4125b79b7096584780e516b89812e01` |
| `meissner_flux_repulsive_hubbard_v1.tex` | 218,469 | `174a5764a2e98fcd9c85b6abb0fbe219e555b9024e179140b4405a3e8b118651` |
| `meissner_flux_repulsive_hubbard_v1_source.zip` | 69,203 | `6df8553c3f178f2213afaf66866b7a0a6d85ff7d48bb4311ea2c586acc62af32` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `939771a627277c3f2b9b7073dded15afe120426185004a647396c8a454612049`) at **`2026-12-26 07:55:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `meissner_flux_repulsive_hubbard_v1.pdf.tsr` certifies `meissner_flux_repulsive_hubbard_v1.pdf` (SHA-256 `46dd4928df049abcf2b131831ace0be6f4125b79b7096584780e516b89812e01`) at **`2026-12-26 07:55:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `939771a627277c3f2b9b7073dded15afe120426185004a647396c8a454612049`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `meissner_flux_repulsive_hubbard_v1.pdf.ots` certifies `meissner_flux_repulsive_hubbard_v1.pdf` (SHA-256 `46dd4928df049abcf2b131831ace0be6f4125b79b7096584780e516b89812e01`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25650133
- **GitHub:** https://github.com/david44hello/paper_meissner_flux_repulsive_hubbard/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25650133`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_meissner_flux_repulsive_hubbard/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_meissner_flux_repulsive_hubbard`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_meissner_flux_repulsive_hubbard (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `meissner_flux_repulsive_hubbard_v1.pdf` and `meissner_flux_repulsive_hubbard_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
