# Cryptographic Timestamp Proof — paper_stokesian_active_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_stokesian_active_laws (v1)`
- **Proof Package Generated:** `2026-12-27 21:16:20 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `441e684e2c3692a687ccfa1fa27a11a79d4d49d22e9e30af85e5d1f126e48ab4`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 21:16:13 UTC** (signed by DigiCert, serial `0x304A798E2A5B9ECD87EF0F80702B2B08`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 21:16 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `stokesian_active_laws_v1.pdf` | 1,152,380 | `5da77f2d27bed5881c55f138e942e4965a28215c187e4821ae7c5c0091987476` |
| `stokesian_active_laws_v1.tex` | 260,817 | `67b5653d40b036f5b17fae8c690a039c36cc1c2226698ac9467a074cb5258a21` |
| `stokesian_active_laws_v1_source.zip` | 205,872 | `3021e8ba151a59d37cdf80b3a1875e702ad5ecdcd28d6f5201beb7bcc491c0c8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `441e684e2c3692a687ccfa1fa27a11a79d4d49d22e9e30af85e5d1f126e48ab4`) at **`2026-12-27 21:16:13 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `stokesian_active_laws_v1.pdf.tsr` certifies `stokesian_active_laws_v1.pdf` (SHA-256 `5da77f2d27bed5881c55f138e942e4965a28215c187e4821ae7c5c0091987476`) at **`2026-12-27 21:16:13 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `441e684e2c3692a687ccfa1fa27a11a79d4d49d22e9e30af85e5d1f126e48ab4`) — **Pending Bitcoin confirmation — submitted 2026-12-27 21:16 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `stokesian_active_laws_v1.pdf.ots` certifies `stokesian_active_laws_v1.pdf` (SHA-256 `5da77f2d27bed5881c55f138e942e4965a28215c187e4821ae7c5c0091987476`) — **Pending Bitcoin confirmation — submitted 2026-12-27 21:16 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25697834
- **GitHub:** https://github.com/david44hello/paper_stokesian_active_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25697834`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_stokesian_active_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_stokesian_active_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_stokesian_active_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `stokesian_active_laws_v1.pdf` and `stokesian_active_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
