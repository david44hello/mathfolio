# Cryptographic Timestamp Proof — paper_singleton_sections_codimension_two (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_singleton_sections_codimension_two (v2)`
- **Proof Package Generated:** `2026-12-29 01:21:45 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3a1ce1e91714255501f46f522fd666ebf1a36ca1d4d9677b90bd91743af97d90`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 01:21:39 UTC** (signed by DigiCert, serial `0xB124AA4A3E5FCCB436D416F39BA9B8A7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 01:21 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `singleton_sections_codimension_two_v2.pdf` | 1,143,197 | `9214e42bf6d43981ec0291d01f612a1968b051b982ffdc860d526a4c07c6bf63` |
| `singleton_sections_codimension_two_v2.tex` | 426,688 | `652457edee5ce22f96d94a4c79e603db9879300d11583051d6c3dda6647eb8a6` |
| `singleton_sections_codimension_two_v2_source.zip` | 148,745 | `5fb7290624f3b978c810a0f0789e99a6fa8f635d2dfa32f55ebc59d86f861fbe` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3a1ce1e91714255501f46f522fd666ebf1a36ca1d4d9677b90bd91743af97d90`) at **`2026-12-29 01:21:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `singleton_sections_codimension_two_v2.pdf.tsr` certifies `singleton_sections_codimension_two_v2.pdf` (SHA-256 `9214e42bf6d43981ec0291d01f612a1968b051b982ffdc860d526a4c07c6bf63`) at **`2026-12-29 01:21:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3a1ce1e91714255501f46f522fd666ebf1a36ca1d4d9677b90bd91743af97d90`) — **Pending Bitcoin confirmation — submitted 2026-12-29 01:21 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `singleton_sections_codimension_two_v2.pdf.ots` certifies `singleton_sections_codimension_two_v2.pdf` (SHA-256 `9214e42bf6d43981ec0291d01f612a1968b051b982ffdc860d526a4c07c6bf63`) — **Pending Bitcoin confirmation — submitted 2026-12-29 01:21 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25734541
- **GitHub:** https://github.com/david44hello/paper_singleton_sections_codimension_two/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25734541`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_singleton_sections_codimension_two/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_singleton_sections_codimension_two`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_singleton_sections_codimension_two (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `singleton_sections_codimension_two_v2.pdf` and `singleton_sections_codimension_two_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
