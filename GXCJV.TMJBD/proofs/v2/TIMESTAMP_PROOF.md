# Cryptographic Timestamp Proof — paper_cube_hyperplane_sections_slicing (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cube_hyperplane_sections_slicing (v2)`
- **Proof Package Generated:** `2026-12-28 00:06:39 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3abc70d129e8ac0c4a05babc04d1c7b29dcaeef9e9716481df79f44d72210b4f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 00:06:33 UTC** (signed by DigiCert, serial `0x32E0B9C9FC1BF7E35852EA4D614DB9C9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 00:06 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cube_hyperplane_sections_slicing_v2.pdf` | 574,040 | `8baccc5db8b37d53e1dde99e9ea291a69cd4ce7763ab2123a74c9630703bd19e` |
| `cube_hyperplane_sections_slicing_v2.tex` | 103,204 | `346e5236f51ccbfac3d6ac213d47473a80505adc6f606d509ba65adbf4245d3c` |
| `cube_hyperplane_sections_slicing_v2_source.zip` | 39,785 | `da59f162970c5dfe5adb9b5ba6fe8b5eac3bfa06ef1416f556c275bdea9d5f6a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3abc70d129e8ac0c4a05babc04d1c7b29dcaeef9e9716481df79f44d72210b4f`) at **`2026-12-28 00:06:33 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cube_hyperplane_sections_slicing_v2.pdf.tsr` certifies `cube_hyperplane_sections_slicing_v2.pdf` (SHA-256 `8baccc5db8b37d53e1dde99e9ea291a69cd4ce7763ab2123a74c9630703bd19e`) at **`2026-12-28 00:06:33 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3abc70d129e8ac0c4a05babc04d1c7b29dcaeef9e9716481df79f44d72210b4f`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cube_hyperplane_sections_slicing_v2.pdf.ots` certifies `cube_hyperplane_sections_slicing_v2.pdf` (SHA-256 `8baccc5db8b37d53e1dde99e9ea291a69cd4ce7763ab2123a74c9630703bd19e`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25700700
- **GitHub:** https://github.com/david44hello/paper_cube_hyperplane_sections_slicing/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25700700`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_cube_hyperplane_sections_slicing/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_cube_hyperplane_sections_slicing`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_cube_hyperplane_sections_slicing (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cube_hyperplane_sections_slicing_v2.pdf` and `cube_hyperplane_sections_slicing_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
