# Cryptographic Timestamp Proof — paper_xy_heisenberg_continuous_transition (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_xy_heisenberg_continuous_transition (v3)`
- **Proof Package Generated:** `2026-12-30 22:18:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `29dd2ccff9921b5c79194180000f94542f5384d1d1a3e88cbfd4c9a0673d3b48`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 22:18:06 UTC** (signed by DigiCert, serial `0xBB4EFEAD4BE478E0906612BF87CDB909`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 22:18 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `xy_heisenberg_continuous_transition_v3.pdf` | 523,423 | `add7a7f4b2153884db97c05127e309f80a775bbcfd0062109a03bf5e798273bd` |
| `xy_heisenberg_continuous_transition_v3.tex` | 110,056 | `6486f54e61b424f7d2115cdf0edd33dc7b3c2dd187a31e2d9da34fd8342748f0` |
| `xy_heisenberg_continuous_transition_v3_source.zip` | 38,468 | `8549e65804008bb29bc34855eeb449e3900f2a86285e4b5b183a2c8c00462bb8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `29dd2ccff9921b5c79194180000f94542f5384d1d1a3e88cbfd4c9a0673d3b48`) at **`2026-12-30 22:18:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `xy_heisenberg_continuous_transition_v3.pdf.tsr` certifies `xy_heisenberg_continuous_transition_v3.pdf` (SHA-256 `add7a7f4b2153884db97c05127e309f80a775bbcfd0062109a03bf5e798273bd`) at **`2026-12-30 22:18:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `29dd2ccff9921b5c79194180000f94542f5384d1d1a3e88cbfd4c9a0673d3b48`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `xy_heisenberg_continuous_transition_v3.pdf.ots` certifies `xy_heisenberg_continuous_transition_v3.pdf` (SHA-256 `add7a7f4b2153884db97c05127e309f80a775bbcfd0062109a03bf5e798273bd`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811843
- **GitHub:** https://github.com/david44hello/paper_xy_heisenberg_continuous_transition/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811843`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_xy_heisenberg_continuous_transition/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_xy_heisenberg_continuous_transition`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_xy_heisenberg_continuous_transition (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `xy_heisenberg_continuous_transition_v3.pdf` and `xy_heisenberg_continuous_transition_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
