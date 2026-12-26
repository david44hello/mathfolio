# Cryptographic Timestamp Proof — paper_perimeter_boundary_term_capacity (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_perimeter_boundary_term_capacity (v1)`
- **Proof Package Generated:** `2026-12-26 16:45:51 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `98fbaf1aa3ff679665908bff59b745af18cf6512958c9f75329c94e4626ae13c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 16:45:44 UTC** (signed by DigiCert, serial `0xA670C5D51A95222C654474542489C0F9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 16:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `perimeter_boundary_term_capacity_v1.pdf` | 435,363 | `0487b60c9282adc9058f8675e2c158823df0ae5f644a3230cc950f6f8aee2395` |
| `perimeter_boundary_term_capacity_v1.tex` | 53,797 | `e2b3505ac9636994a1e6e84bd17d5690e9fd87998d3829a8d84fdd020d155322` |
| `perimeter_boundary_term_capacity_v1_source.zip` | 19,677 | `0f5461568cad81df891d9cda77d97bd8fe9b1f2d98cb5244610f20b208788140` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `98fbaf1aa3ff679665908bff59b745af18cf6512958c9f75329c94e4626ae13c`) at **`2026-12-26 16:45:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `perimeter_boundary_term_capacity_v1.pdf.tsr` certifies `perimeter_boundary_term_capacity_v1.pdf` (SHA-256 `0487b60c9282adc9058f8675e2c158823df0ae5f644a3230cc950f6f8aee2395`) at **`2026-12-26 16:45:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `98fbaf1aa3ff679665908bff59b745af18cf6512958c9f75329c94e4626ae13c`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `perimeter_boundary_term_capacity_v1.pdf.ots` certifies `perimeter_boundary_term_capacity_v1.pdf` (SHA-256 `0487b60c9282adc9058f8675e2c158823df0ae5f644a3230cc950f6f8aee2395`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25661665
- **GitHub:** https://github.com/david44hello/paper_perimeter_boundary_term_capacity/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25661665`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_perimeter_boundary_term_capacity/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_perimeter_boundary_term_capacity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_perimeter_boundary_term_capacity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `perimeter_boundary_term_capacity_v1.pdf` and `perimeter_boundary_term_capacity_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
