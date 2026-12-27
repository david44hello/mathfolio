# Cryptographic Timestamp Proof — paper_quantum_van_der_waals_self_bound (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_quantum_van_der_waals_self_bound (v2)`
- **Proof Package Generated:** `2026-12-27 10:00:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6659d803b8a3e9a4e993012d4160be00eaff07f3907e0ddf1e4b8ad6a5cced93`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 10:00:23 UTC** (signed by DigiCert, serial `0xAB502981D434918591E35A8E72D93196`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 10:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `quantum_van_der_waals_self_bound_v2.pdf` | 643,697 | `053a62afb90743226087a1e78c4f19a61aa3877d22c3f28b15f219e437f205c7` |
| `quantum_van_der_waals_self_bound_v2.tex` | 145,889 | `52c7443b27b845ecf85c4933989a0540ee1d59a66de33cff4947671aabba7ff7` |
| `quantum_van_der_waals_self_bound_v2_source.zip` | 44,116 | `d098dbc8c095110c3e1839882304d51c73c4c8eb234e14989293c1da616d40fe` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6659d803b8a3e9a4e993012d4160be00eaff07f3907e0ddf1e4b8ad6a5cced93`) at **`2026-12-27 10:00:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `quantum_van_der_waals_self_bound_v2.pdf.tsr` certifies `quantum_van_der_waals_self_bound_v2.pdf` (SHA-256 `053a62afb90743226087a1e78c4f19a61aa3877d22c3f28b15f219e437f205c7`) at **`2026-12-27 10:00:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6659d803b8a3e9a4e993012d4160be00eaff07f3907e0ddf1e4b8ad6a5cced93`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `quantum_van_der_waals_self_bound_v2.pdf.ots` certifies `quantum_van_der_waals_self_bound_v2.pdf` (SHA-256 `053a62afb90743226087a1e78c4f19a61aa3877d22c3f28b15f219e437f205c7`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25681821
- **GitHub:** https://github.com/david44hello/paper_quantum_van_der_waals_self_bound/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25681821`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_quantum_van_der_waals_self_bound/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_quantum_van_der_waals_self_bound`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_quantum_van_der_waals_self_bound (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `quantum_van_der_waals_self_bound_v2.pdf` and `quantum_van_der_waals_self_bound_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
