# Cryptographic Timestamp Proof — paper_superfluid_two_fluid_five_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_superfluid_two_fluid_five_laws (v1)`
- **Proof Package Generated:** `2026-12-29 10:17:05 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `da1e57a8e2cb37c35161f5bb4e27ba7a41678eee3e9f5e8184a749ed8f25bda2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 10:16:59 UTC** (signed by DigiCert, serial `0xE7F0A774FAC64764AA019F33E31CD53A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 10:17 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `superfluid_two_fluid_five_laws_v1.pdf` | 1,014,146 | `f545e8b9396b41103adc6936ecd7cafe35482befa7c81c3a43488bcf45bfdd7c` |
| `superfluid_two_fluid_five_laws_v1.tex` | 182,379 | `56fcbc56d586d1bb7c39c45162b195885e72bfb55e8a675f310bcf86f458974e` |
| `superfluid_two_fluid_five_laws_v1_source.zip` | 250,565 | `5a60ef9342ee2d78e3cf14cd134ef72f808cbf86498adb73eccc4b5f61260e21` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `da1e57a8e2cb37c35161f5bb4e27ba7a41678eee3e9f5e8184a749ed8f25bda2`) at **`2026-12-29 10:16:59 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `superfluid_two_fluid_five_laws_v1.pdf.tsr` certifies `superfluid_two_fluid_five_laws_v1.pdf` (SHA-256 `f545e8b9396b41103adc6936ecd7cafe35482befa7c81c3a43488bcf45bfdd7c`) at **`2026-12-29 10:16:59 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `da1e57a8e2cb37c35161f5bb4e27ba7a41678eee3e9f5e8184a749ed8f25bda2`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:17 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `superfluid_two_fluid_five_laws_v1.pdf.ots` certifies `superfluid_two_fluid_five_laws_v1.pdf` (SHA-256 `f545e8b9396b41103adc6936ecd7cafe35482befa7c81c3a43488bcf45bfdd7c`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:17 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25747983
- **GitHub:** https://github.com/david44hello/paper_superfluid_two_fluid_five_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25747983`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_superfluid_two_fluid_five_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_superfluid_two_fluid_five_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_superfluid_two_fluid_five_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `superfluid_two_fluid_five_laws_v1.pdf` and `superfluid_two_fluid_five_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
