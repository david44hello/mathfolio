# Cryptographic Timestamp Proof — paper_list_edge_colouring_local_restrictions (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_list_edge_colouring_local_restrictions (v1)`
- **Proof Package Generated:** `2026-12-31 04:47:01 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `408a9b93cdce3975ff7532887c22ed33dc28b13b7743770448642660e872645c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:46:54 UTC** (signed by DigiCert, serial `0x045C87334C3E8191760691C3DC6EB1AC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:46 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `list_edge_colouring_local_restrictions_v1.pdf` | 1,019,178 | `16fe4e216f0421d5a870fe82cd23ea8248dd0a4ae3a0b6401002876e771698fa` |
| `list_edge_colouring_local_restrictions_v1.tex` | 469,812 | `f1b3c007ed385f0d717f623f54aa8c0ad556058d83a99a74668f6652cd95fe1c` |
| `list_edge_colouring_local_restrictions_v1_source.zip` | 150,006 | `ca1fb569335e635e552fd53c79fa7d096df016213fdb595f24e0c86b166700e7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `408a9b93cdce3975ff7532887c22ed33dc28b13b7743770448642660e872645c`) at **`2026-12-31 04:46:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `list_edge_colouring_local_restrictions_v1.pdf.tsr` certifies `list_edge_colouring_local_restrictions_v1.pdf` (SHA-256 `16fe4e216f0421d5a870fe82cd23ea8248dd0a4ae3a0b6401002876e771698fa`) at **`2026-12-31 04:46:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `408a9b93cdce3975ff7532887c22ed33dc28b13b7743770448642660e872645c`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:46 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `list_edge_colouring_local_restrictions_v1.pdf.ots` certifies `list_edge_colouring_local_restrictions_v1.pdf` (SHA-256 `16fe4e216f0421d5a870fe82cd23ea8248dd0a4ae3a0b6401002876e771698fa`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:46 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821409
- **GitHub:** https://github.com/david44hello/paper_list_edge_colouring_local_restrictions/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821409`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_list_edge_colouring_local_restrictions/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_list_edge_colouring_local_restrictions`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_list_edge_colouring_local_restrictions (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `list_edge_colouring_local_restrictions_v1.pdf` and `list_edge_colouring_local_restrictions_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
