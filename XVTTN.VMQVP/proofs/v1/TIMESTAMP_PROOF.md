# Cryptographic Timestamp Proof — paper_critical_heat_changing_shapes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_critical_heat_changing_shapes (v1)`
- **Proof Package Generated:** `2026-12-29 03:41:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6c39ec529f95cf541c14515836ed32891eba89f0f4f9c3c798b14add9ee21e6b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 03:41:21 UTC** (signed by DigiCert, serial `0x1C5F117E24BC25F9DC41EE41530D9888`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 03:41 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `critical_heat_changing_shapes_v1.pdf` | 418,308 | `a7faf4bd7f2600a38a5c3577d357f9340ed28b4e9e8884e1687354ab390f2735` |
| `critical_heat_changing_shapes_v1.tex` | 36,626 | `0c9a8f9b65130548aec1b9012575ca4708a97b8bc35acbe60ac8b3d1735a44d6` |
| `critical_heat_changing_shapes_v1_source.zip` | 14,413 | `36d0b82b3cc370feeafc182da923bfb3efd35d5fb7c8c1d5fe1787a801471e61` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6c39ec529f95cf541c14515836ed32891eba89f0f4f9c3c798b14add9ee21e6b`) at **`2026-12-29 03:41:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `critical_heat_changing_shapes_v1.pdf.tsr` certifies `critical_heat_changing_shapes_v1.pdf` (SHA-256 `a7faf4bd7f2600a38a5c3577d357f9340ed28b4e9e8884e1687354ab390f2735`) at **`2026-12-29 03:41:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6c39ec529f95cf541c14515836ed32891eba89f0f4f9c3c798b14add9ee21e6b`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `critical_heat_changing_shapes_v1.pdf.ots` certifies `critical_heat_changing_shapes_v1.pdf` (SHA-256 `a7faf4bd7f2600a38a5c3577d357f9340ed28b4e9e8884e1687354ab390f2735`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25737133
- **GitHub:** https://github.com/david44hello/paper_critical_heat_changing_shapes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25737133`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_critical_heat_changing_shapes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_critical_heat_changing_shapes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_critical_heat_changing_shapes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `critical_heat_changing_shapes_v1.pdf` and `critical_heat_changing_shapes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
