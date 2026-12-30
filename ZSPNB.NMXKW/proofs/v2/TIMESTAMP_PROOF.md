# Cryptographic Timestamp Proof — paper_boltzmann_many_futures_one_end (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_boltzmann_many_futures_one_end (v2)`
- **Proof Package Generated:** `2026-12-30 17:55:07 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `90c2955a0cba4822861a6178ad341aed81cb620bc380116469e20fb3ab39f8f1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 17:55:01 UTC** (signed by DigiCert, serial `0xFEFAED4AA910AD4E08BB765BF6F62395`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 17:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `boltzmann_many_futures_one_end_v2.pdf` | 1,087,457 | `caee620671b253771f546d0f391cc184f86d765c944605f44b570d5d92b20f5e` |
| `boltzmann_many_futures_one_end_v2.tex` | 329,020 | `da0fb2854aa564bb950eb156d2cc4bb533ea90be1e2d04082c93a4d4927e390b` |
| `boltzmann_many_futures_one_end_v2_source.zip` | 96,518 | `fb0838ed36e220574454ad1628929141878f67ad6b14351f8bec8b7c343b9c05` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `90c2955a0cba4822861a6178ad341aed81cb620bc380116469e20fb3ab39f8f1`) at **`2026-12-30 17:55:01 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `boltzmann_many_futures_one_end_v2.pdf.tsr` certifies `boltzmann_many_futures_one_end_v2.pdf` (SHA-256 `caee620671b253771f546d0f391cc184f86d765c944605f44b570d5d92b20f5e`) at **`2026-12-30 17:55:01 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `90c2955a0cba4822861a6178ad341aed81cb620bc380116469e20fb3ab39f8f1`) — **Pending Bitcoin confirmation — submitted 2026-12-30 17:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `boltzmann_many_futures_one_end_v2.pdf.ots` certifies `boltzmann_many_futures_one_end_v2.pdf` (SHA-256 `caee620671b253771f546d0f391cc184f86d765c944605f44b570d5d92b20f5e`) — **Pending Bitcoin confirmation — submitted 2026-12-30 17:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25801987
- **GitHub:** https://github.com/david44hello/paper_boltzmann_many_futures_one_end/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25801987`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_boltzmann_many_futures_one_end/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_boltzmann_many_futures_one_end`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_boltzmann_many_futures_one_end (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `boltzmann_many_futures_one_end_v2.pdf` and `boltzmann_many_futures_one_end_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
