# Cryptographic Timestamp Proof — paper_zonotopes_two_extra_generators_slicing (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_zonotopes_two_extra_generators_slicing (v1)`
- **Proof Package Generated:** `2026-12-27 13:20:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `602047d1d869ce7d027fad93aa7dbf84ca1d0e942f4554fc0d2051d56556491a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 13:20:22 UTC** (signed by DigiCert, serial `0xE253410A9A2A579FA6B06B96D8D9439C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 13:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `zonotopes_two_extra_generators_v1.pdf` | 404,287 | `c417767967ad72ef5eccaee3b2cf1ea74c05807f33e55e81c9fc45ec19fabdf1` |
| `zonotopes_two_extra_generators_v1.tex` | 40,355 | `4d30685cfde9565a0bf0201dc23e6619904d8448b119a6d147aae1db316bc517` |
| `zonotopes_two_extra_generators_v1_source.zip` | 15,802 | `4cef192c133126a0f4dc4f3d276b58517491d14f95bc49026131b5e9d5b7b20b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `602047d1d869ce7d027fad93aa7dbf84ca1d0e942f4554fc0d2051d56556491a`) at **`2026-12-27 13:20:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `zonotopes_two_extra_generators_v1.pdf.tsr` certifies `zonotopes_two_extra_generators_v1.pdf` (SHA-256 `c417767967ad72ef5eccaee3b2cf1ea74c05807f33e55e81c9fc45ec19fabdf1`) at **`2026-12-27 13:20:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `602047d1d869ce7d027fad93aa7dbf84ca1d0e942f4554fc0d2051d56556491a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `zonotopes_two_extra_generators_v1.pdf.ots` certifies `zonotopes_two_extra_generators_v1.pdf` (SHA-256 `c417767967ad72ef5eccaee3b2cf1ea74c05807f33e55e81c9fc45ec19fabdf1`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25687099
- **GitHub:** https://github.com/david44hello/paper_zonotopes_two_extra_generators_slicing/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25687099`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_zonotopes_two_extra_generators_slicing/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_zonotopes_two_extra_generators_slicing`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_zonotopes_two_extra_generators_slicing (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `zonotopes_two_extra_generators_v1.pdf` and `zonotopes_two_extra_generators_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
