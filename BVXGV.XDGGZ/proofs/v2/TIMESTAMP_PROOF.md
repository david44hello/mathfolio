# Cryptographic Timestamp Proof — paper_3d_elastic_adhesion_laws (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d_elastic_adhesion_laws (v2)`
- **Proof Package Generated:** `2026-12-27 07:55:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a1e119f04d4f5686a9ca94c6b8212d64396a0dd4775886d5ae4c24e1e4e55453`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 07:55:24 UTC** (signed by DigiCert, serial `0x8D0956ED78F13CEB33620BA2E050D904`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 07:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_elastic_adhesion_laws_v2.pdf` | 960,719 | `bbe13c50fa6d1a7349043e52981c6b7fc869c3dbb46dd036e92ed0eaed887e89` |
| `3d_elastic_adhesion_laws_v2.tex` | 170,599 | `33ceadd40589ae737996cec21c90b767c612e080e13ec0ff55c3c2178f8731ba` |
| `3d_elastic_adhesion_laws_v2_source.zip` | 197,272 | `b1ad663318305745eb3665841b9508eae6a63157106b76ad30211dd0e12fb3df` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a1e119f04d4f5686a9ca94c6b8212d64396a0dd4775886d5ae4c24e1e4e55453`) at **`2026-12-27 07:55:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_elastic_adhesion_laws_v2.pdf.tsr` certifies `3d_elastic_adhesion_laws_v2.pdf` (SHA-256 `bbe13c50fa6d1a7349043e52981c6b7fc869c3dbb46dd036e92ed0eaed887e89`) at **`2026-12-27 07:55:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a1e119f04d4f5686a9ca94c6b8212d64396a0dd4775886d5ae4c24e1e4e55453`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_elastic_adhesion_laws_v2.pdf.ots` certifies `3d_elastic_adhesion_laws_v2.pdf` (SHA-256 `bbe13c50fa6d1a7349043e52981c6b7fc869c3dbb46dd036e92ed0eaed887e89`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25679119
- **GitHub:** https://github.com/david44hello/paper_3d_elastic_adhesion_laws/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25679119`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d_elastic_adhesion_laws/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d_elastic_adhesion_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d_elastic_adhesion_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_elastic_adhesion_laws_v2.pdf` and `3d_elastic_adhesion_laws_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
