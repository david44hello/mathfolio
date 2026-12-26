# Cryptographic Timestamp Proof — paper_biharmonic_hypersurfaces (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_biharmonic_hypersurfaces (v2)`
- **Proof Package Generated:** `2026-12-26 09:33:04 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `982d322535de65cb83db71afce78ab05d17c1e48b962740dfb39a5380903449e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 09:32:58 UTC** (signed by DigiCert, serial `0x6A7DE7A0D47458AF3ADCE37F37261449`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 09:33 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `biharmonic_hypersurfaces_v2.pdf` | 469,766 | `6acced471152f01b75aa2cbcbaca81e3c28611a5a6e870d085930ddb9f61a08f` |
| `biharmonic_hypersurfaces_v2.tex` | 54,066 | `ac0d37ebdd6487c487e0a43112b997cb38842b90868699171e9ab6da46437b59` |
| `biharmonic_hypersurfaces_v2_source.zip` | 18,928 | `272860143f83aad8b2d6d47ffaa030e30da73fc33a64402a8dca9527b8e38922` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `982d322535de65cb83db71afce78ab05d17c1e48b962740dfb39a5380903449e`) at **`2026-12-26 09:32:58 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `biharmonic_hypersurfaces_v2.pdf.tsr` certifies `biharmonic_hypersurfaces_v2.pdf` (SHA-256 `6acced471152f01b75aa2cbcbaca81e3c28611a5a6e870d085930ddb9f61a08f`) at **`2026-12-26 09:32:58 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `982d322535de65cb83db71afce78ab05d17c1e48b962740dfb39a5380903449e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 09:33 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `biharmonic_hypersurfaces_v2.pdf.ots` certifies `biharmonic_hypersurfaces_v2.pdf` (SHA-256 `6acced471152f01b75aa2cbcbaca81e3c28611a5a6e870d085930ddb9f61a08f`) — **Pending Bitcoin confirmation — submitted 2026-12-26 09:33 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25652174
- **GitHub:** https://github.com/david44hello/paper_biharmonic_hypersurfaces/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25652174`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_biharmonic_hypersurfaces/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_biharmonic_hypersurfaces`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_biharmonic_hypersurfaces (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `biharmonic_hypersurfaces_v2.pdf` and `biharmonic_hypersurfaces_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
