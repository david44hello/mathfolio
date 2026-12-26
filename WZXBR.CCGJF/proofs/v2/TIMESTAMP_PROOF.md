# Cryptographic Timestamp Proof — paper_ising-unique-lightest-particle (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ising-unique-lightest-particle (v2)`
- **Proof Package Generated:** `2026-12-26 01:20:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9dd8870f8dad1532c75a5c6af8af9ce0d0ec5924b6c5fb6a8140ed0d819e3537`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 01:20:24 UTC** (signed by DigiCert, serial `0x3D7418CD3BFE717DF159AC261768B850`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 01:20 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ising_unique_lightest_particle_v2.pdf` | 698,999 | `1fb8db4b19248ba48148da125c7d608bbfc8764ba21d1d11f84a4b6ff4890d78` |
| `ising_unique_lightest_particle_v2.tex` | 150,594 | `77d594eff43b4faff8b9a98667576d6f78ab029588869145cfb5092ba2f791a0` |
| `ising_unique_lightest_particle_v2_source.zip` | 46,107 | `763f675187d372c63034acaa0f7fb473d44e2d832ed45fbfd7da94f1891d1623` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9dd8870f8dad1532c75a5c6af8af9ce0d0ec5924b6c5fb6a8140ed0d819e3537`) at **`2026-12-26 01:20:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ising_unique_lightest_particle_v2.pdf.tsr` certifies `ising_unique_lightest_particle_v2.pdf` (SHA-256 `1fb8db4b19248ba48148da125c7d608bbfc8764ba21d1d11f84a4b6ff4890d78`) at **`2026-12-26 01:20:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9dd8870f8dad1532c75a5c6af8af9ce0d0ec5924b6c5fb6a8140ed0d819e3537`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ising_unique_lightest_particle_v2.pdf.ots` certifies `ising_unique_lightest_particle_v2.pdf` (SHA-256 `1fb8db4b19248ba48148da125c7d608bbfc8764ba21d1d11f84a4b6ff4890d78`) — **Pending Bitcoin confirmation — submitted 2026-12-26 01:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25643977
- **GitHub:** https://github.com/david44hello/paper_ising-unique-lightest-particle/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25643977`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_ising-unique-lightest-particle/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_ising-unique-lightest-particle`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ising_unique_lightest_particle_v2.pdf` and `ising_unique_lightest_particle_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
