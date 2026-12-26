# Cryptographic Timestamp Proof — paper_hard_balls_rectangular_boxes (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_balls_rectangular_boxes (v2)`
- **Proof Package Generated:** `2026-12-26 18:50:37 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `dcffd2ef7da7361e46d81f42e856ea11a096fe67fd44c6b7c9ea9d5fba1bc4ee`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 18:50:31 UTC** (signed by DigiCert, serial `0x5EF55A76B0BBD43B160ACB1E2C3B0169`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981721 at 2026-12-26 19:09:45 UTC** (block hash `00000000000000000001d8567ff59345f47c3343a76201f23d40611f2af3e4bf`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ergodicity_hard_balls_rectangular_boxes_v2.pdf` | 687,311 | `2fae241b3c0335687ef9fa6be3336fed332d142c13fdcef23b8a2048b0145082` |
| `ergodicity_hard_balls_rectangular_boxes_v2.tex` | 208,808 | `9a5033973f08b044149a7a9d2d718538e993eab86136623aec75f463e5ae697e` |
| `ergodicity_hard_balls_rectangular_boxes_v2_source.zip` | 72,766 | `e3ace59b83158b362b81fd5ad119eeae86a9a3114d0192b1a7ed933e8389f905` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `dcffd2ef7da7361e46d81f42e856ea11a096fe67fd44c6b7c9ea9d5fba1bc4ee`) at **`2026-12-26 18:50:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ergodicity_hard_balls_rectangular_boxes_v2.pdf.tsr` certifies `ergodicity_hard_balls_rectangular_boxes_v2.pdf` (SHA-256 `2fae241b3c0335687ef9fa6be3336fed332d142c13fdcef23b8a2048b0145082`) at **`2026-12-26 18:50:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `dcffd2ef7da7361e46d81f42e856ea11a096fe67fd44c6b7c9ea9d5fba1bc4ee`) — **Confirmed in Bitcoin block #981721 at `2026-12-26 19:09:45 UTC`** (block `00000000000000000001d8567ff59345f47c3343a76201f23d40611f2af3e4bf`).
- **OpenTimestamps (`.ots`):** `ergodicity_hard_balls_rectangular_boxes_v2.pdf.ots` certifies `ergodicity_hard_balls_rectangular_boxes_v2.pdf` (SHA-256 `2fae241b3c0335687ef9fa6be3336fed332d142c13fdcef23b8a2048b0145082`) — **Confirmed in Bitcoin block #981721 at `2026-12-26 19:09:45 UTC`** (block `00000000000000000001d8567ff59345f47c3343a76201f23d40611f2af3e4bf`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25665141
- **GitHub:** https://github.com/david44hello/paper_hard_balls_rectangular_boxes/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25665141`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_balls_rectangular_boxes/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_balls_rectangular_boxes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_balls_rectangular_boxes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ergodicity_hard_balls_rectangular_boxes_v2.pdf` and `ergodicity_hard_balls_rectangular_boxes_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
