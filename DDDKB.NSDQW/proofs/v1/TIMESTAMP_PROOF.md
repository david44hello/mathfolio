# Cryptographic Timestamp Proof — paper_round-hole-drops-hubbard-model (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_round-hole-drops-hubbard-model (v1)`
- **Proof Package Generated:** `2026-12-24 06:00:22 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e0f30e661118a960e69f9fbe5c38f1955d9be4039e78819e669567f8c7315f62`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 06:00:16 UTC** (signed by DigiCert, serial `0x73346D3D0AE811E603CC7CE16EB7D55B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 06:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `round_hole_drops_hubbard_model_v1.pdf` | 536,371 | `708fa258f33c0d2cb10e83209cee2a71f8f84ba06cf7c703e1245ca3c5f175cb` |
| `round_hole_drops_hubbard_model_v1.tex` | 94,962 | `9984d5448038c88a96d4eb7aaecafed41c788f19aeeaff3de47dc92d9f21fd1b` |
| `round_hole_drops_hubbard_model_v1_source.zip` | 31,191 | `4ff1c1615dd7f292123c14b94f16b34a7391afd145f004bb003b59dc8dc7bfd3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e0f30e661118a960e69f9fbe5c38f1955d9be4039e78819e669567f8c7315f62`) at **`2026-12-24 06:00:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `round_hole_drops_hubbard_model_v1.pdf.tsr` certifies `round_hole_drops_hubbard_model_v1.pdf` (SHA-256 `708fa258f33c0d2cb10e83209cee2a71f8f84ba06cf7c703e1245ca3c5f175cb`) at **`2026-12-24 06:00:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e0f30e661118a960e69f9fbe5c38f1955d9be4039e78819e669567f8c7315f62`) — **Pending Bitcoin confirmation — submitted 2026-12-24 06:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `round_hole_drops_hubbard_model_v1.pdf.ots` certifies `round_hole_drops_hubbard_model_v1.pdf` (SHA-256 `708fa258f33c0d2cb10e83209cee2a71f8f84ba06cf7c703e1245ca3c5f175cb`) — **Pending Bitcoin confirmation — submitted 2026-12-24 06:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25589816
- **GitHub:** https://github.com/david44hello/paper_round-hole-drops-hubbard-model/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25589816`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_round-hole-drops-hubbard-model/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_round-hole-drops-hubbard-model`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_round-hole-drops-hubbard-model (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `round_hole_drops_hubbard_model_v1.pdf` and `round_hole_drops_hubbard_model_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
