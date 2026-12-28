# Cryptographic Timestamp Proof — paper_seidel_tang_exchange_estimates_closed_surfaces (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_seidel_tang_exchange_estimates_closed_surfaces (v1)`
- **Proof Package Generated:** `2026-12-28 08:05:52 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5485f29348f2fad86df7ade9922c8f30f158c0ad91c0fe1789120ceabd3837dd`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 08:05:46 UTC** (signed by DigiCert, serial `0xDC33669B2BC49A9EFEB28C773034179C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 08:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `seidel_tang_exchange_estimates_closed_surfaces_v1.pdf` | 390,545 | `5291b27e5dee6a945736a5ea296664c19022f2ebea7b5e0d212f90cb475bc85c` |
| `seidel_tang_exchange_estimates_closed_surfaces_v1.tex` | 28,278 | `8227f86a2130d0ee0cc57effac8e6683192b218e87c121516fbbe7a20d63eece` |
| `seidel_tang_exchange_estimates_closed_surfaces_v1_source.zip` | 11,543 | `366f3454c51e34e9ea524dc4aeeb253fd23b04a2c479d227099c92c9cfc85e9d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5485f29348f2fad86df7ade9922c8f30f158c0ad91c0fe1789120ceabd3837dd`) at **`2026-12-28 08:05:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `seidel_tang_exchange_estimates_closed_surfaces_v1.pdf.tsr` certifies `seidel_tang_exchange_estimates_closed_surfaces_v1.pdf` (SHA-256 `5291b27e5dee6a945736a5ea296664c19022f2ebea7b5e0d212f90cb475bc85c`) at **`2026-12-28 08:05:46 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5485f29348f2fad86df7ade9922c8f30f158c0ad91c0fe1789120ceabd3837dd`) — **Pending Bitcoin confirmation — submitted 2026-12-28 08:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `seidel_tang_exchange_estimates_closed_surfaces_v1.pdf.ots` certifies `seidel_tang_exchange_estimates_closed_surfaces_v1.pdf` (SHA-256 `5291b27e5dee6a945736a5ea296664c19022f2ebea7b5e0d212f90cb475bc85c`) — **Pending Bitcoin confirmation — submitted 2026-12-28 08:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25709158
- **GitHub:** https://github.com/david44hello/paper_seidel_tang_exchange_estimates_closed_surfaces/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25709158`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_seidel_tang_exchange_estimates_closed_surfaces/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_seidel_tang_exchange_estimates_closed_surfaces`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `seidel_tang_exchange_estimates_closed_surfaces_v1.pdf` and `seidel_tang_exchange_estimates_closed_surfaces_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
