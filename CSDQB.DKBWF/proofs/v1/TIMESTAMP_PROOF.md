# Cryptographic Timestamp Proof — paper_polya_ball_sections (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_ball_sections (v1)`
- **Proof Package Generated:** `2026-12-26 07:45:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f296f7bea7bf4215741c1cbba4be43f5cbc75851f0f150430316187e15c65c40`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 07:45:19 UTC** (signed by DigiCert, serial `0x5671F3BC26C27F516FF44E87F396649B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 07:45 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_ball_sections_v1.pdf` | 374,989 | `5d8f4b5c0066061e4461d9791853d514f8ea6cb55995977861f6385a4f9e30be` |
| `polya_ball_sections_v1.tex` | 31,056 | `e312459978ee412ab356c8deea4e17081be11c48ba5e6326191b73e2b76ae3b7` |
| `polya_ball_sections_v1_source.zip` | 12,461 | `2f711b04a9318ec24043d8fd36baef4fec5dd2d8053f8b54bfe55fc83a57abd5` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f296f7bea7bf4215741c1cbba4be43f5cbc75851f0f150430316187e15c65c40`) at **`2026-12-26 07:45:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_ball_sections_v1.pdf.tsr` certifies `polya_ball_sections_v1.pdf` (SHA-256 `5d8f4b5c0066061e4461d9791853d514f8ea6cb55995977861f6385a4f9e30be`) at **`2026-12-26 07:45:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f296f7bea7bf4215741c1cbba4be43f5cbc75851f0f150430316187e15c65c40`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polya_ball_sections_v1.pdf.ots` certifies `polya_ball_sections_v1.pdf` (SHA-256 `5d8f4b5c0066061e4461d9791853d514f8ea6cb55995977861f6385a4f9e30be`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25649531
- **GitHub:** https://github.com/david44hello/paper_polya_ball_sections/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25649531`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_ball_sections/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_ball_sections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_ball_sections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_ball_sections_v1.pdf` and `polya_ball_sections_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
