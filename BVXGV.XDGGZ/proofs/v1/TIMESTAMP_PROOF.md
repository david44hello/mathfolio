# Cryptographic Timestamp Proof — paper_3d_elastic_adhesion_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d_elastic_adhesion_laws (v1)`
- **Proof Package Generated:** `2026-12-25 21:58:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `73d7d4a6ac604dac32fa7e18a31bd8f575e926e91f7d6365b8e6ae6ced235a98`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 21:58:21 UTC** (signed by DigiCert, serial `0xC70F841FC88FB93F2A87AD0B6AE60B38`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 21:58 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_elastic_adhesion_laws.pdf` | 957,510 | `65f6ec6aa19a469d013d986f7494e046aaedb4e8dd1b9b37d9ae354c5a8551e6` |
| `3d_elastic_adhesion_laws.tex` | 170,184 | `9060ced3a4587e2f360b5113242993f9e88915ef606da32737f8d6b864528cf4` |
| `3d_elastic_adhesion_laws_source.zip` | 197,152 | `a489c47c4df9186ae8db6bcc8b692a551e43fbdaec7128f9b82d7af0b399199e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `73d7d4a6ac604dac32fa7e18a31bd8f575e926e91f7d6365b8e6ae6ced235a98`) at **`2026-12-25 21:58:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_elastic_adhesion_laws.pdf.tsr` certifies `3d_elastic_adhesion_laws.pdf` (SHA-256 `65f6ec6aa19a469d013d986f7494e046aaedb4e8dd1b9b37d9ae354c5a8551e6`) at **`2026-12-25 21:58:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `73d7d4a6ac604dac32fa7e18a31bd8f575e926e91f7d6365b8e6ae6ced235a98`) — **Pending Bitcoin confirmation — submitted 2026-12-25 21:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_elastic_adhesion_laws.pdf.ots` certifies `3d_elastic_adhesion_laws.pdf` (SHA-256 `65f6ec6aa19a469d013d986f7494e046aaedb4e8dd1b9b37d9ae354c5a8551e6`) — **Pending Bitcoin confirmation — submitted 2026-12-25 21:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25641597
- **GitHub:** https://github.com/david44hello/paper_3d_elastic_adhesion_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25641597`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d_elastic_adhesion_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d_elastic_adhesion_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d_elastic_adhesion_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_elastic_adhesion_laws.pdf` and `3d_elastic_adhesion_laws.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
