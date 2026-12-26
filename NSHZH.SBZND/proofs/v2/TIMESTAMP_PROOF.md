# Cryptographic Timestamp Proof — paper_polyhedral_billiards_weak_mixing (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polyhedral_billiards_weak_mixing (v2)`
- **Proof Package Generated:** `2026-12-26 19:40:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a2121e73ed67ae2a9580740b57cd157fa95295beca99b8ab188d794779892ed2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 19:40:36 UTC** (signed by DigiCert, serial `0x69DFC105999AB44F74D3ACA81D0E11C6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 19:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polyhedral_billiards_weak_mixing_v2.pdf` | 1,254,539 | `c557f86e6ce96826f8035fbbcc4e0995377697149d4e27ca0b4974b101186c39` |
| `polyhedral_billiards_weak_mixing_v2.tex` | 233,927 | `abec6147665d6b38a878ec0b21e48a31bc64daace76adc3be3b4bb4452722d72` |
| `polyhedral_billiards_weak_mixing_v2_source.zip` | 1,297,991 | `3f9d0fd1a629aae7f3283e73bb3e330243219fd6799d6135f86a7537c30d2d7e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a2121e73ed67ae2a9580740b57cd157fa95295beca99b8ab188d794779892ed2`) at **`2026-12-26 19:40:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polyhedral_billiards_weak_mixing_v2.pdf.tsr` certifies `polyhedral_billiards_weak_mixing_v2.pdf` (SHA-256 `c557f86e6ce96826f8035fbbcc4e0995377697149d4e27ca0b4974b101186c39`) at **`2026-12-26 19:40:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a2121e73ed67ae2a9580740b57cd157fa95295beca99b8ab188d794779892ed2`) — **Pending Bitcoin confirmation — submitted 2026-12-26 19:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polyhedral_billiards_weak_mixing_v2.pdf.ots` certifies `polyhedral_billiards_weak_mixing_v2.pdf` (SHA-256 `c557f86e6ce96826f8035fbbcc4e0995377697149d4e27ca0b4974b101186c39`) — **Pending Bitcoin confirmation — submitted 2026-12-26 19:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25664770
- **GitHub:** https://github.com/david44hello/paper_polyhedral_billiards_weak_mixing/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25664770`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_polyhedral_billiards_weak_mixing/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_polyhedral_billiards_weak_mixing`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polyhedral_billiards_weak_mixing (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polyhedral_billiards_weak_mixing_v2.pdf` and `polyhedral_billiards_weak_mixing_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
