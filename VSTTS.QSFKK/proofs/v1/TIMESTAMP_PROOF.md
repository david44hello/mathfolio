# Cryptographic Timestamp Proof — paper_bugeaud_padic_logarithms (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_bugeaud_padic_logarithms (v1)`
- **Proof Package Generated:** `2026-12-25 13:05:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c5a4e945d7fc46b9db83e2f5e09b03a58eff6889e31363e5c41c479d6b1f2266`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 13:05:20 UTC** (signed by DigiCert, serial `0x2AA6C404A433F00D35D8406D479116C1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 13:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `bugeaud_padic_logarithms_v1.pdf` | 559,700 | `44316b9c13329b5d9ea081d20f78bafb78e3bd282005185f1bcb3c0da1387ab2` |
| `bugeaud_padic_logarithms_v1.tex` | 89,188 | `0a910235608bdc4a212ac86ca57921543ef73401d194e230f5f716eb07dd294a` |
| `bugeaud_padic_logarithms_v1_source.zip` | 28,655 | `be845525c2baec380fe3347924adc42a59a189fac0ce99301a4ca3cf2f01132a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c5a4e945d7fc46b9db83e2f5e09b03a58eff6889e31363e5c41c479d6b1f2266`) at **`2026-12-25 13:05:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `bugeaud_padic_logarithms_v1.pdf.tsr` certifies `bugeaud_padic_logarithms_v1.pdf` (SHA-256 `44316b9c13329b5d9ea081d20f78bafb78e3bd282005185f1bcb3c0da1387ab2`) at **`2026-12-25 13:05:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c5a4e945d7fc46b9db83e2f5e09b03a58eff6889e31363e5c41c479d6b1f2266`) — **Pending Bitcoin confirmation — submitted 2026-12-25 13:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `bugeaud_padic_logarithms_v1.pdf.ots` certifies `bugeaud_padic_logarithms_v1.pdf` (SHA-256 `44316b9c13329b5d9ea081d20f78bafb78e3bd282005185f1bcb3c0da1387ab2`) — **Pending Bitcoin confirmation — submitted 2026-12-25 13:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25629747
- **GitHub:** https://github.com/david44hello/paper_bugeaud_padic_logarithms/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25629747`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_bugeaud_padic_logarithms/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_bugeaud_padic_logarithms`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_bugeaud_padic_logarithms (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `bugeaud_padic_logarithms_v1.pdf` and `bugeaud_padic_logarithms_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
