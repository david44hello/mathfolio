# Cryptographic Timestamp Proof — paper_hard_balls_rectangular_boxes (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_balls_rectangular_boxes (v3)`
- **Proof Package Generated:** `2026-12-29 02:25:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `90a523a25b5cf5146de04d22ec9b23a1e7f90c510389b01bff523dd03ba75287`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 02:25:29 UTC** (signed by DigiCert, serial `0x138E8E4F240E6BDB469022E4811DC5CF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 02:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ergodicity_hard_balls_rectangular_boxes_v3.pdf` | 869,085 | `51f845f03c01b82840f55a94a97067c83c41663d4bd0f32dea16a9570b724256` |
| `ergodicity_hard_balls_rectangular_boxes_v3.tex` | 254,328 | `fc4dae7c6e9dfa61fbc69d23f34c86c51cefa85a07dc6153cad0211e02795388` |
| `ergodicity_hard_balls_rectangular_boxes_v3_source.zip` | 192,756 | `740594b01d2257c4e7d65d3cea734d37005f15d79fc20182ffa390c9991fc26e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `90a523a25b5cf5146de04d22ec9b23a1e7f90c510389b01bff523dd03ba75287`) at **`2026-12-29 02:25:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ergodicity_hard_balls_rectangular_boxes_v3.pdf.tsr` certifies `ergodicity_hard_balls_rectangular_boxes_v3.pdf` (SHA-256 `51f845f03c01b82840f55a94a97067c83c41663d4bd0f32dea16a9570b724256`) at **`2026-12-29 02:25:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `90a523a25b5cf5146de04d22ec9b23a1e7f90c510389b01bff523dd03ba75287`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ergodicity_hard_balls_rectangular_boxes_v3.pdf.ots` certifies `ergodicity_hard_balls_rectangular_boxes_v3.pdf` (SHA-256 `51f845f03c01b82840f55a94a97067c83c41663d4bd0f32dea16a9570b724256`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25735686
- **GitHub:** https://github.com/david44hello/paper_hard_balls_rectangular_boxes/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25735686`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_balls_rectangular_boxes/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_balls_rectangular_boxes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_balls_rectangular_boxes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ergodicity_hard_balls_rectangular_boxes_v3.pdf` and `ergodicity_hard_balls_rectangular_boxes_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
