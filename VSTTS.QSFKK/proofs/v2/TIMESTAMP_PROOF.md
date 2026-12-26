# Cryptographic Timestamp Proof — paper_bugeaud_padic_logarithms (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_bugeaud_padic_logarithms (v2)`
- **Proof Package Generated:** `2026-12-26 00:55:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `612381df603ab2960c86adce68d0e3df4fe7df895deb1c47ecd9c86416808638`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 00:55:24 UTC** (signed by DigiCert, serial `0x642DC837A6CB1069CC04EB64884C1C82`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 00:55 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `bugeaud_padic_logarithms_v2.pdf` | 560,067 | `22a670bca9f38661847a492a1b2eb86ee66c97cd275db724a1e490f803629e57` |
| `bugeaud_padic_logarithms_v2.tex` | 89,502 | `2a526d340cc81e99e1231b92547a9946f0aeead9b9505f518808bfae9f0c8ef8` |
| `bugeaud_padic_logarithms_v2_source.zip` | 28,706 | `865bf8d75dc34d7caea13b811c7c8f16b4f9bd6047d83c763b14a36e11477878` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `612381df603ab2960c86adce68d0e3df4fe7df895deb1c47ecd9c86416808638`) at **`2026-12-26 00:55:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `bugeaud_padic_logarithms_v2.pdf.tsr` certifies `bugeaud_padic_logarithms_v2.pdf` (SHA-256 `22a670bca9f38661847a492a1b2eb86ee66c97cd275db724a1e490f803629e57`) at **`2026-12-26 00:55:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `612381df603ab2960c86adce68d0e3df4fe7df895deb1c47ecd9c86416808638`) — **Pending Bitcoin confirmation — submitted 2026-12-26 00:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `bugeaud_padic_logarithms_v2.pdf.ots` certifies `bugeaud_padic_logarithms_v2.pdf` (SHA-256 `22a670bca9f38661847a492a1b2eb86ee66c97cd275db724a1e490f803629e57`) — **Pending Bitcoin confirmation — submitted 2026-12-26 00:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25643685
- **GitHub:** https://github.com/david44hello/paper_bugeaud_padic_logarithms/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25643685`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_bugeaud_padic_logarithms/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_bugeaud_padic_logarithms`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_bugeaud_padic_logarithms (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `bugeaud_padic_logarithms_v2.pdf` and `bugeaud_padic_logarithms_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
