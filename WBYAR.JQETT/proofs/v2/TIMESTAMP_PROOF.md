# Cryptographic Timestamp Proof — paper_brauer-manin-curves-global-function-fields (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_brauer-manin-curves-global-function-fields (v2)`
- **Proof Package Generated:** `2026-12-23 15:04:07 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9508760a491c17e6fac0bb3d9297bff5feab81a17de076a393018367b7118d38`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 15:04:05 UTC** (signed by DigiCert, serial `0xD98E586FE267CA9BC298E836A8BBD918`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 15:04 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `brauer_manin_curves_global_function_fields_v2_frozen.pdf` | 492,508 | `93ed87682bef6d5a94f55e1b83cf1b67086ca83a862b2237a9fa6e22a0ab39f2` |
| `brauer_manin_curves_global_function_fields_v2_source.zip` | 15,936 | `6cdb5d3247cdf0024ec826a0cbccca62d8a66ef54c9bd250f039389ec8e07220` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9508760a491c17e6fac0bb3d9297bff5feab81a17de076a393018367b7118d38`) at **`2026-12-23 15:04:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `brauer_manin_curves_global_function_fields_v2_frozen.pdf.tsr` certifies `brauer_manin_curves_global_function_fields_v2_frozen.pdf` (SHA-256 `93ed87682bef6d5a94f55e1b83cf1b67086ca83a862b2237a9fa6e22a0ab39f2`) at **`2026-12-23 15:04:05 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9508760a491c17e6fac0bb3d9297bff5feab81a17de076a393018367b7118d38`) — **Pending Bitcoin confirmation — submitted 2026-12-23 15:04 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `brauer_manin_curves_global_function_fields_v2_frozen.pdf.ots` certifies `brauer_manin_curves_global_function_fields_v2_frozen.pdf` (SHA-256 `93ed87682bef6d5a94f55e1b83cf1b67086ca83a862b2237a9fa6e22a0ab39f2`) — **Pending Bitcoin confirmation — submitted 2026-12-23 15:04 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25569071
- **GitHub:** https://github.com/david44hello/paper_brauer-manin-curves-global-function-fields/tree/v2
- **Wayback Machine** (`https://zenodo.org/records/25569071`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_brauer-manin-curves-global-function-fields/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_brauer-manin-curves-global-function-fields`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_brauer-manin-curves-global-function-fields (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `brauer_manin_curves_global_function_fields_v2_frozen.pdf` and `brauer_manin_curves_global_function_fields_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
