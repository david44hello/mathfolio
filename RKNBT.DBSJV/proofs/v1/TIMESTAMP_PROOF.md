# Cryptographic Timestamp Proof — paper_doped_insulator_superconducting_order (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_doped_insulator_superconducting_order (v1)`
- **Proof Package Generated:** `2026-12-26 14:40:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `de5b6be57a363fcc0a071552d0d493d3e1c2e31c50bf5da407feac6adbe6e23c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 14:40:27 UTC** (signed by DigiCert, serial `0xD4F456D7B7757A67F8B51B4EB5B1659C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 14:40 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `doped_insulator_superconducting_order_v1.pdf` | 1,141,408 | `9bd9836b95058ec14268e951b17e7554ba7ead6d79350c873d82a7c9be89a837` |
| `doped_insulator_superconducting_order_v1.tex` | 424,351 | `71bd14a33fcefb74ddaf5f8ee44313710538ea1fb7740315b724d0b2903d49a9` |
| `doped_insulator_superconducting_order_v1_source.zip` | 126,760 | `0781fd1a8de6e0bba1357213216e674378f36b1886b9076de132d98ac77ea4dc` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `de5b6be57a363fcc0a071552d0d493d3e1c2e31c50bf5da407feac6adbe6e23c`) at **`2026-12-26 14:40:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `doped_insulator_superconducting_order_v1.pdf.tsr` certifies `doped_insulator_superconducting_order_v1.pdf` (SHA-256 `9bd9836b95058ec14268e951b17e7554ba7ead6d79350c873d82a7c9be89a837`) at **`2026-12-26 14:40:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `de5b6be57a363fcc0a071552d0d493d3e1c2e31c50bf5da407feac6adbe6e23c`) — **Pending Bitcoin confirmation — submitted 2026-12-26 14:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `doped_insulator_superconducting_order_v1.pdf.ots` certifies `doped_insulator_superconducting_order_v1.pdf` (SHA-256 `9bd9836b95058ec14268e951b17e7554ba7ead6d79350c873d82a7c9be89a837`) — **Pending Bitcoin confirmation — submitted 2026-12-26 14:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25659029
- **GitHub:** https://github.com/david44hello/paper_doped_insulator_superconducting_order/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25659029`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_doped_insulator_superconducting_order/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_doped_insulator_superconducting_order`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_doped_insulator_superconducting_order (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `doped_insulator_superconducting_order_v1.pdf` and `doped_insulator_superconducting_order_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
