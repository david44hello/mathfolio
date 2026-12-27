# Cryptographic Timestamp Proof — paper_quantum_scattering_causal_limits (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_quantum_scattering_causal_limits (v2)`
- **Proof Package Generated:** `2026-12-27 09:10:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2693bb11e6fd0fd5675f0489e32dbf19af32120e34b91ef8dca7d36b9f23549d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 09:10:23 UTC** (signed by DigiCert, serial `0xEAFCF73753E06791BBDCF1EDF7EB2664`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 09:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `quantum_scattering_causal_limits_v2.pdf` | 1,048,473 | `044aa7f4bcc6db2101e376890149a3b279021f59ecdf425ff5e8a907941c6851` |
| `quantum_scattering_causal_limits_v2.tex` | 176,654 | `ab8a8aaf591ed70aafe42a8ad2bbfeb26c61c699a64c8cffdbba55320eee9b3b` |
| `quantum_scattering_causal_limits_v2_source.zip` | 190,583 | `67283f41b07497e288c9a2318d6f0e148f30cb3e16cfd8fade75162fcf8dad16` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2693bb11e6fd0fd5675f0489e32dbf19af32120e34b91ef8dca7d36b9f23549d`) at **`2026-12-27 09:10:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `quantum_scattering_causal_limits_v2.pdf.tsr` certifies `quantum_scattering_causal_limits_v2.pdf` (SHA-256 `044aa7f4bcc6db2101e376890149a3b279021f59ecdf425ff5e8a907941c6851`) at **`2026-12-27 09:10:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2693bb11e6fd0fd5675f0489e32dbf19af32120e34b91ef8dca7d36b9f23549d`) — **Pending Bitcoin confirmation — submitted 2026-12-27 09:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `quantum_scattering_causal_limits_v2.pdf.ots` certifies `quantum_scattering_causal_limits_v2.pdf` (SHA-256 `044aa7f4bcc6db2101e376890149a3b279021f59ecdf425ff5e8a907941c6851`) — **Pending Bitcoin confirmation — submitted 2026-12-27 09:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25680199
- **GitHub:** https://github.com/david44hello/paper_quantum_scattering_causal_limits/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25680199`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_quantum_scattering_causal_limits/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_quantum_scattering_causal_limits`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_quantum_scattering_causal_limits (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `quantum_scattering_causal_limits_v2.pdf` and `quantum_scattering_causal_limits_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
