# Cryptographic Timestamp Proof — paper_escaped_nematic_textures (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_escaped_nematic_textures (v2)`
- **Proof Package Generated:** `2026-12-27 20:45:32 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a3279db10af3af26ff7b8f3fe83568686859ac386a9fa2408f829b31d06f2d39`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 20:45:25 UTC** (signed by DigiCert, serial `0x1B324EF502B98D4AA48BAD4FD352679D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 20:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `escaped_nematic_textures_and_calibrations_v2.pdf` | 814,890 | `61d92df0f117cd50103fb866afcb36b81feffbb5712e658c999a6c632d9febab` |
| `escaped_nematic_textures_and_calibrations_v2.tex` | 117,977 | `973eca9a6548881fdddab758ee38fbab3035228ba5bb1f58eb01ce9f351d4234` |
| `escaped_nematic_textures_and_calibrations_v2_source.zip` | 216,261 | `7903f40710c1db728d6afca59441e7c55dc97893636ed6079925916f917bee14` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a3279db10af3af26ff7b8f3fe83568686859ac386a9fa2408f829b31d06f2d39`) at **`2026-12-27 20:45:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `escaped_nematic_textures_and_calibrations_v2.pdf.tsr` certifies `escaped_nematic_textures_and_calibrations_v2.pdf` (SHA-256 `61d92df0f117cd50103fb866afcb36b81feffbb5712e658c999a6c632d9febab`) at **`2026-12-27 20:45:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a3279db10af3af26ff7b8f3fe83568686859ac386a9fa2408f829b31d06f2d39`) — **Pending Bitcoin confirmation — submitted 2026-12-27 20:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `escaped_nematic_textures_and_calibrations_v2.pdf.ots` certifies `escaped_nematic_textures_and_calibrations_v2.pdf` (SHA-256 `61d92df0f117cd50103fb866afcb36b81feffbb5712e658c999a6c632d9febab`) — **Pending Bitcoin confirmation — submitted 2026-12-27 20:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25697381
- **GitHub:** https://github.com/david44hello/paper_escaped_nematic_textures/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25697381`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_escaped_nematic_textures/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_escaped_nematic_textures`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_escaped_nematic_textures (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `escaped_nematic_textures_and_calibrations_v2.pdf` and `escaped_nematic_textures_and_calibrations_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
