# Cryptographic Timestamp Proof — paper_quantum_scattering_causal_limits (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_quantum_scattering_causal_limits (v1)`
- **Proof Package Generated:** `2026-12-25 20:10:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c98eca7a37cc738c0a69c268c753db3266249e04bb5126dffd2f6616b2badb30`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 20:10:22 UTC** (signed by DigiCert, serial `0x086183E6A4210A0D38848AF013BB8466`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 20:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `quantum_scattering_causal_limits_v1.pdf` | 1,048,152 | `7c6723d18ddc63a9af6e3794d6e1fa1d7cafb24ddf52fb8ac3617231e899699e` |
| `quantum_scattering_causal_limits_v1.tex` | 176,168 | `15f5425e8a7bccef13d8a4d01b731730257499f12c0e2bbc777b8e19f4806b8e` |
| `quantum_scattering_causal_limits_v1_source.zip` | 190,472 | `0c99f3a7b1830079b36a2092fde3a52e28c6a9809da52cd14e4ab7251f060238` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c98eca7a37cc738c0a69c268c753db3266249e04bb5126dffd2f6616b2badb30`) at **`2026-12-25 20:10:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `quantum_scattering_causal_limits_v1.pdf.tsr` certifies `quantum_scattering_causal_limits_v1.pdf` (SHA-256 `7c6723d18ddc63a9af6e3794d6e1fa1d7cafb24ddf52fb8ac3617231e899699e`) at **`2026-12-25 20:10:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c98eca7a37cc738c0a69c268c753db3266249e04bb5126dffd2f6616b2badb30`) — **Pending Bitcoin confirmation — submitted 2026-12-25 20:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `quantum_scattering_causal_limits_v1.pdf.ots` certifies `quantum_scattering_causal_limits_v1.pdf` (SHA-256 `7c6723d18ddc63a9af6e3794d6e1fa1d7cafb24ddf52fb8ac3617231e899699e`) — **Pending Bitcoin confirmation — submitted 2026-12-25 20:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25639508
- **GitHub:** https://github.com/david44hello/paper_quantum_scattering_causal_limits/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25639508`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_quantum_scattering_causal_limits/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_quantum_scattering_causal_limits`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_quantum_scattering_causal_limits (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `quantum_scattering_causal_limits_v1.pdf` and `quantum_scattering_causal_limits_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
