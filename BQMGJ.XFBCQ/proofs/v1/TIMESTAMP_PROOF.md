# Cryptographic Timestamp Proof — paper_two_wave_speeds_in_elastic_solids (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_two_wave_speeds_in_elastic_solids (v1)`
- **Proof Package Generated:** `2026-12-28 08:45:50 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `344f6c8679609c3b22d8e8e929703c8df6f83068249a8a3e5555d10ae1f5a577`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 08:45:43 UTC** (signed by DigiCert, serial `0x771564517BCCA4C8D4EF1ABE0353DE9C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 08:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `two_wave_speeds_in_elastic_solids_v1.pdf` | 1,095,485 | `e4c8d390fe2fa81cf596a910b5988dae02e46dce70094315b87186ee0967ba4a` |
| `two_wave_speeds_in_elastic_solids_v1.tex` | 216,484 | `5b3e9e67c12c51926500a78eea8c3569e8cfcbcfba6cae56aac94ffbe1947423` |
| `two_wave_speeds_in_elastic_solids_v1_source.zip` | 246,582 | `04c07b5f4adf8ad9c365f941e92eb8a73474bd8c54cc059a9bbfc7c43f84ab30` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `344f6c8679609c3b22d8e8e929703c8df6f83068249a8a3e5555d10ae1f5a577`) at **`2026-12-28 08:45:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `two_wave_speeds_in_elastic_solids_v1.pdf.tsr` certifies `two_wave_speeds_in_elastic_solids_v1.pdf` (SHA-256 `e4c8d390fe2fa81cf596a910b5988dae02e46dce70094315b87186ee0967ba4a`) at **`2026-12-28 08:45:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `344f6c8679609c3b22d8e8e929703c8df6f83068249a8a3e5555d10ae1f5a577`) — **Pending Bitcoin confirmation — submitted 2026-12-28 08:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `two_wave_speeds_in_elastic_solids_v1.pdf.ots` certifies `two_wave_speeds_in_elastic_solids_v1.pdf` (SHA-256 `e4c8d390fe2fa81cf596a910b5988dae02e46dce70094315b87186ee0967ba4a`) — **Pending Bitcoin confirmation — submitted 2026-12-28 08:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25710486
- **GitHub:** https://github.com/david44hello/paper_two_wave_speeds_in_elastic_solids/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25710486`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_two_wave_speeds_in_elastic_solids/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_two_wave_speeds_in_elastic_solids`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `two_wave_speeds_in_elastic_solids_v1.pdf` and `two_wave_speeds_in_elastic_solids_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
