# Cryptographic Timestamp Proof — paper_parabolic-uniform-rectifiability-two-singular-integrals (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_parabolic-uniform-rectifiability-two-singular-integrals (v2)`
- **Proof Package Generated:** `2026-12-28 04:06:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `53cc48a259c48bf2ee4bf2a7cb112092aad8bebd607ce172569059c427f15abf`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 04:06:07 UTC** (signed by DigiCert, serial `0x5D473558C75153AAA1CDE069F9BB3193`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 04:06 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `parabolic_uniform_rectifiability_two_singular_integrals_v2.pdf` | 507,673 | `d7f2c0dd362392f579c7311145e1465ffd8e7bb22f7711aeaa77291207f60a89` |
| `parabolic_uniform_rectifiability_two_singular_integrals_v2.tex` | 83,978 | `647562d1f5953dfa9423807315f793dd25e30ead2c126cc09c1b9eec4d767fa1` |
| `parabolic_uniform_rectifiability_two_singular_integrals_v2_source.zip` | 31,635 | `7f4143f38dc81e5b7dfe175f332b2ad537b14ee25f05c95e86317478f8ec4679` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `53cc48a259c48bf2ee4bf2a7cb112092aad8bebd607ce172569059c427f15abf`) at **`2026-12-28 04:06:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `parabolic_uniform_rectifiability_two_singular_integrals_v2.pdf.tsr` certifies `parabolic_uniform_rectifiability_two_singular_integrals_v2.pdf` (SHA-256 `d7f2c0dd362392f579c7311145e1465ffd8e7bb22f7711aeaa77291207f60a89`) at **`2026-12-28 04:06:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `53cc48a259c48bf2ee4bf2a7cb112092aad8bebd607ce172569059c427f15abf`) — **Pending Bitcoin confirmation — submitted 2026-12-28 04:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `parabolic_uniform_rectifiability_two_singular_integrals_v2.pdf.ots` certifies `parabolic_uniform_rectifiability_two_singular_integrals_v2.pdf` (SHA-256 `d7f2c0dd362392f579c7311145e1465ffd8e7bb22f7711aeaa77291207f60a89`) — **Pending Bitcoin confirmation — submitted 2026-12-28 04:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25704407
- **GitHub:** https://github.com/david44hello/paper_parabolic-uniform-rectifiability-two-singular-integrals/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25704407`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_parabolic-uniform-rectifiability-two-singular-integrals/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_parabolic-uniform-rectifiability-two-singular-integrals`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_parabolic-uniform-rectifiability-two-singular-integrals (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `parabolic_uniform_rectifiability_two_singular_integrals_v2.pdf` and `parabolic_uniform_rectifiability_two_singular_integrals_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
