# Cryptographic Timestamp Proof — paper_griffith_crack_regularity (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_griffith_crack_regularity (v1)`
- **Proof Package Generated:** `2026-12-29 04:55:32 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f14669bf55080de4a6d9f5b3461f93d23a2da4962914ef1a893f9aa4247453c6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 04:55:26 UTC** (signed by DigiCert, serial `0xD60280FDAC72D4588597B534B96C9FBF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 04:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `griffith_crack_regularity_v1.pdf` | 797,644 | `5b541f082337f6875c2c79071db82d3447d7e0c4115850057acac5815ee896f6` |
| `griffith_crack_regularity_v1.tex` | 208,720 | `5d5267b79ba8969ee5b501070c47a944281948c6c5fd9f85349822e94b30ef63` |
| `griffith_crack_regularity_v1_source.zip` | 59,698 | `95e40709fd58f23e9ddf1478c5e728abfcd3e8fbcea9a17d5d7e9dc3f2372a4a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f14669bf55080de4a6d9f5b3461f93d23a2da4962914ef1a893f9aa4247453c6`) at **`2026-12-29 04:55:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `griffith_crack_regularity_v1.pdf.tsr` certifies `griffith_crack_regularity_v1.pdf` (SHA-256 `5b541f082337f6875c2c79071db82d3447d7e0c4115850057acac5815ee896f6`) at **`2026-12-29 04:55:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f14669bf55080de4a6d9f5b3461f93d23a2da4962914ef1a893f9aa4247453c6`) — **Pending Bitcoin confirmation — submitted 2026-12-29 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `griffith_crack_regularity_v1.pdf.ots` certifies `griffith_crack_regularity_v1.pdf` (SHA-256 `5b541f082337f6875c2c79071db82d3447d7e0c4115850057acac5815ee896f6`) — **Pending Bitcoin confirmation — submitted 2026-12-29 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25738413
- **GitHub:** https://github.com/david44hello/paper_griffith_crack_regularity/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25738413`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_griffith_crack_regularity/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_griffith_crack_regularity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_griffith_crack_regularity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `griffith_crack_regularity_v1.pdf` and `griffith_crack_regularity_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
