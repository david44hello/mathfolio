# Cryptographic Timestamp Proof — paper_hard_balls_rectangular_boxes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_balls_rectangular_boxes (v1)`
- **Proof Package Generated:** `2026-12-26 08:40:48 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `97be239fa770b1537df0542f301a51cc2ae7d7187f22c3ba4f5e34e5fbc2d39c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 08:40:41 UTC** (signed by DigiCert, serial `0xD8C79B171AB93A7E3367B51D85D4A880`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 08:40 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ergodicity_hard_balls_rectangular_boxes_v1.pdf` | 686,852 | `a8acdafb502e64d83187f8f21cafd2e6ab31fcba57d8985d289c2e51bfdb402c` |
| `ergodicity_hard_balls_rectangular_boxes_v1.tex` | 208,382 | `1e59d6f52175a3faf975b7a4d0db366f34342148094409b6b34f8a1423068e8f` |
| `ergodicity_hard_balls_rectangular_boxes_v1_source.zip` | 72,678 | `b36fe6ed7edb7b1c312740fb2c50446b097d33bcbdc8778ed237a9df9e974d87` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `97be239fa770b1537df0542f301a51cc2ae7d7187f22c3ba4f5e34e5fbc2d39c`) at **`2026-12-26 08:40:41 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ergodicity_hard_balls_rectangular_boxes_v1.pdf.tsr` certifies `ergodicity_hard_balls_rectangular_boxes_v1.pdf` (SHA-256 `a8acdafb502e64d83187f8f21cafd2e6ab31fcba57d8985d289c2e51bfdb402c`) at **`2026-12-26 08:40:41 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `97be239fa770b1537df0542f301a51cc2ae7d7187f22c3ba4f5e34e5fbc2d39c`) — **Pending Bitcoin confirmation — submitted 2026-12-26 08:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ergodicity_hard_balls_rectangular_boxes_v1.pdf.ots` certifies `ergodicity_hard_balls_rectangular_boxes_v1.pdf` (SHA-256 `a8acdafb502e64d83187f8f21cafd2e6ab31fcba57d8985d289c2e51bfdb402c`) — **Pending Bitcoin confirmation — submitted 2026-12-26 08:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25651131
- **GitHub:** https://github.com/david44hello/paper_hard_balls_rectangular_boxes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25651131`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_balls_rectangular_boxes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_balls_rectangular_boxes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_balls_rectangular_boxes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ergodicity_hard_balls_rectangular_boxes_v1.pdf` and `ergodicity_hard_balls_rectangular_boxes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
