# Cryptographic Timestamp Proof — paper_polya_stretched_convex_bodies (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_stretched_convex_bodies (v1)`
- **Proof Package Generated:** `2026-12-26 09:31:43 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `57906df1dc7cf8efaf55110c3dd8d07ade61aa6f2d1ad7f07f65ae54e1fb0e92`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 09:31:36 UTC** (signed by DigiCert, serial `0xC4050BD711113137813B6249A646D97F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 09:31 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_stretched_convex_bodies_v1.pdf` | 447,351 | `a18f92f5c7440af14af66cc3c409ce636909cb82fda94aee9b3349e80e2630ce` |
| `polya_stretched_convex_bodies_v1.tex` | 72,414 | `134368940eb99313226d5bc4fe8a8197c2696e896e9cfd30424d2f82d3756b98` |
| `polya_stretched_convex_bodies_v1_source.zip` | 26,184 | `f1f6730deadda64b0417d2e4796a8c93f9abf1701125157f08e93e181f098cbf` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `57906df1dc7cf8efaf55110c3dd8d07ade61aa6f2d1ad7f07f65ae54e1fb0e92`) at **`2026-12-26 09:31:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_stretched_convex_bodies_v1.pdf.tsr` certifies `polya_stretched_convex_bodies_v1.pdf` (SHA-256 `a18f92f5c7440af14af66cc3c409ce636909cb82fda94aee9b3349e80e2630ce`) at **`2026-12-26 09:31:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `57906df1dc7cf8efaf55110c3dd8d07ade61aa6f2d1ad7f07f65ae54e1fb0e92`) — **Pending Bitcoin confirmation — submitted 2026-12-26 09:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polya_stretched_convex_bodies_v1.pdf.ots` certifies `polya_stretched_convex_bodies_v1.pdf` (SHA-256 `a18f92f5c7440af14af66cc3c409ce636909cb82fda94aee9b3349e80e2630ce`) — **Pending Bitcoin confirmation — submitted 2026-12-26 09:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25652340
- **GitHub:** https://github.com/david44hello/paper_polya_stretched_convex_bodies/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25652340`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_stretched_convex_bodies/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_stretched_convex_bodies`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_stretched_convex_bodies (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_stretched_convex_bodies_v1.pdf` and `polya_stretched_convex_bodies_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
