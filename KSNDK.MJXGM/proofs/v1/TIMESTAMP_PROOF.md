# Cryptographic Timestamp Proof — paper_parabolic-uniform-rectifiability-two-singular-integrals (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_parabolic-uniform-rectifiability-two-singular-integrals (v1)`
- **Proof Package Generated:** `2026-12-26 05:05:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `46eb4b6a005d4ce4ee9ac9ab04a41ed64d400e0efbf687d1230c36e8930a671e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 05:05:25 UTC** (signed by DigiCert, serial `0xC44ADA7519ACD4B85AF8919A9B0761AF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 05:05 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `parabolic_uniform_rectifiability_two_singular_integrals_v1.pdf` | 507,081 | `2f28e09e41d4def5def463c39f921e13acf588378a282f4a294457a75e74bd32` |
| `parabolic_uniform_rectifiability_two_singular_integrals_v1.tex` | 83,531 | `e8f4c5102cb9966d2e58ac0b56b57fa2a5a8e9c2cbd2144ac348a4ca22cd53a3` |
| `parabolic_uniform_rectifiability_two_singular_integrals_v1_source.zip` | 31,531 | `7026098b7a5e2c66403154704c2d8268eeee78ae898c4044b70ace40f2a816d4` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `46eb4b6a005d4ce4ee9ac9ab04a41ed64d400e0efbf687d1230c36e8930a671e`) at **`2026-12-26 05:05:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `parabolic_uniform_rectifiability_two_singular_integrals_v1.pdf.tsr` certifies `parabolic_uniform_rectifiability_two_singular_integrals_v1.pdf` (SHA-256 `2f28e09e41d4def5def463c39f921e13acf588378a282f4a294457a75e74bd32`) at **`2026-12-26 05:05:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `46eb4b6a005d4ce4ee9ac9ab04a41ed64d400e0efbf687d1230c36e8930a671e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 05:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `parabolic_uniform_rectifiability_two_singular_integrals_v1.pdf.ots` certifies `parabolic_uniform_rectifiability_two_singular_integrals_v1.pdf` (SHA-256 `2f28e09e41d4def5def463c39f921e13acf588378a282f4a294457a75e74bd32`) — **Pending Bitcoin confirmation — submitted 2026-12-26 05:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25646288
- **GitHub:** https://github.com/david44hello/paper_parabolic-uniform-rectifiability-two-singular-integrals/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25646288`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_parabolic-uniform-rectifiability-two-singular-integrals/tree/v1`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_parabolic-uniform-rectifiability-two-singular-integrals`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_parabolic-uniform-rectifiability-two-singular-integrals (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `parabolic_uniform_rectifiability_two_singular_integrals_v1.pdf` and `parabolic_uniform_rectifiability_two_singular_integrals_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
