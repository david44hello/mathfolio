# Cryptographic Timestamp Proof — paper_hear_complex_projective_plane (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hear_complex_projective_plane (v1)`
- **Proof Package Generated:** `2027-01-01 14:20:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7c3cae81d843e54a12de4f139a2711753badcbc8b21b26e887a15c20d011df3f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 14:20:07 UTC** (signed by DigiCert, serial `0x30AAB171241F3E2CB84C0BC8F38F639D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 14:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hear_complex_projective_plane_v1.pdf` | 438,968 | `a27754603f137b722e6424a1ebfebb743dd397d6165862305fe76beb76a44d35` |
| `hear_complex_projective_plane_v1.tex` | 49,047 | `f4aa211185c4851edf3cb8f0298d39c8a6bc540d5562d6217ba4ff59f5fe89f6` |
| `hear_complex_projective_plane_v1_source.zip` | 15,628 | `168dcc3dc1e3d7d47c1790d865d5e1fc370707227cf6181988d6e2d5cb50e38b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7c3cae81d843e54a12de4f139a2711753badcbc8b21b26e887a15c20d011df3f`) at **`2027-01-01 14:20:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hear_complex_projective_plane_v1.pdf.tsr` certifies `hear_complex_projective_plane_v1.pdf` (SHA-256 `a27754603f137b722e6424a1ebfebb743dd397d6165862305fe76beb76a44d35`) at **`2027-01-01 14:20:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7c3cae81d843e54a12de4f139a2711753badcbc8b21b26e887a15c20d011df3f`) — **Pending Bitcoin confirmation — submitted 2027-01-01 14:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hear_complex_projective_plane_v1.pdf.ots` certifies `hear_complex_projective_plane_v1.pdf` (SHA-256 `a27754603f137b722e6424a1ebfebb743dd397d6165862305fe76beb76a44d35`) — **Pending Bitcoin confirmation — submitted 2027-01-01 14:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25867726
- **GitHub:** https://github.com/david44hello/paper_hear_complex_projective_plane/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25867726`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hear_complex_projective_plane/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hear_complex_projective_plane`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hear_complex_projective_plane (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hear_complex_projective_plane_v1.pdf` and `hear_complex_projective_plane_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
