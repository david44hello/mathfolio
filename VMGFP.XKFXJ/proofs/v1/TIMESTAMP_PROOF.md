# Cryptographic Timestamp Proof — paper_finite_stefan_boltzmann (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_finite_stefan_boltzmann (v1)`
- **Proof Package Generated:** `2026-12-26 01:28:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e0f11a21c6bdb7fb450303ffaa06e6cd4ff794c3fa26ec6022ca0b4dc296d568`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 01:28:23 UTC** (signed by DigiCert, serial `0x1AE4CD04D20E61A0E62C6B4783198048`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 01:28 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `finite_stefan_boltzmann_law.pdf` | 926,253 | `05e5715043ce42530213913ac82c4ed2e4d3a9948e6d6b601a9424249de839a5` |
| `finite_stefan_boltzmann_law.tex` | 136,854 | `5f438c00192d361a2acf4d7b6887968848086aec6c82beb47fa08e1c29870491` |
| `finite_stefan_boltzmann_law_source.zip` | 217,487 | `9ed5782d5a97ea6659b66c23ce2447cbbc5d83668acbb443766880dbafffe46b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e0f11a21c6bdb7fb450303ffaa06e6cd4ff794c3fa26ec6022ca0b4dc296d568`) at **`2026-12-26 01:28:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `finite_stefan_boltzmann_law.pdf.tsr` certifies `finite_stefan_boltzmann_law.pdf` (SHA-256 `05e5715043ce42530213913ac82c4ed2e4d3a9948e6d6b601a9424249de839a5`) at **`2026-12-26 01:28:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e0f11a21c6bdb7fb450303ffaa06e6cd4ff794c3fa26ec6022ca0b4dc296d568`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:28 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `finite_stefan_boltzmann_law.pdf.ots` certifies `finite_stefan_boltzmann_law.pdf` (SHA-256 `05e5715043ce42530213913ac82c4ed2e4d3a9948e6d6b601a9424249de839a5`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:28 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25644381
- **GitHub:** https://github.com/david44hello/paper_finite_stefan_boltzmann/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25644381`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_finite_stefan_boltzmann/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_finite_stefan_boltzmann`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `finite_stefan_boltzmann_law.pdf` and `finite_stefan_boltzmann_law.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
