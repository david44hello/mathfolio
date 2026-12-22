# Cryptographic Timestamp Proof — paper_planar-lpp-sharp-upper-deviations (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_planar-lpp-sharp-upper-deviations (v1)`
- **Proof Package Generated:** `2026-12-20 12:21:57 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `fbbcb218c1ec8790de2e0d499a7762ee83b306356f85a9a8f195be4b0ab19f52`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-20 12:21:50 UTC** (signed by DigiCert, serial `0x7E8EFD60FCC5FE2F10C7DE168E052358`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #980926 at 2026-12-20 12:37:44 UTC** (block hash `00000000000000000000482c1ab5fae0e0c75fb2d1efbf9071f63394edfb72bf`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `planar_lpp_sharp_upper_deviations_v1.pdf` | 1,108,260 | `3412b26d296040a5486e4254475317c99de8a4d99cdbf1931ec02e4f873b3db4` |
| `planar_lpp_sharp_upper_deviations_v1_source.zip` | 130,198 | `f78284c3e66abe23051606505541854fb0f4a69c54aa74804be3c4923fcfda71` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `fbbcb218c1ec8790de2e0d499a7762ee83b306356f85a9a8f195be4b0ab19f52`) at **`2026-12-20 12:21:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `planar_lpp_sharp_upper_deviations_v1.pdf.tsr` certifies `planar_lpp_sharp_upper_deviations_v1.pdf` (SHA-256 `3412b26d296040a5486e4254475317c99de8a4d99cdbf1931ec02e4f873b3db4`) at **`2026-12-20 12:21:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `fbbcb218c1ec8790de2e0d499a7762ee83b306356f85a9a8f195be4b0ab19f52`) — **Confirmed in Bitcoin block #980926 at `2026-12-20 12:37:44 UTC`** (block `00000000000000000000482c1ab5fae0e0c75fb2d1efbf9071f63394edfb72bf`).
- **OpenTimestamps (`.ots`):** `planar_lpp_sharp_upper_deviations_v1.pdf.ots` certifies `planar_lpp_sharp_upper_deviations_v1.pdf` (SHA-256 `3412b26d296040a5486e4254475317c99de8a4d99cdbf1931ec02e4f873b3db4`) — **Confirmed in Bitcoin block #980926 at `2026-12-20 12:37:44 UTC`** (block `00000000000000000000482c1ab5fae0e0c75fb2d1efbf9071f63394edfb72bf`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25450421
- **GitHub:** https://github.com/david44hello/paper_planar-lpp-sharp-upper-deviations/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25450421`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_planar-lpp-sharp-upper-deviations/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_planar-lpp-sharp-upper-deviations`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `planar_lpp_sharp_upper_deviations_v1.pdf` and `planar_lpp_sharp_upper_deviations_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
