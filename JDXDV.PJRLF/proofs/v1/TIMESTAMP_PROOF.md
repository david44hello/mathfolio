# Cryptographic Timestamp Proof — paper_quadratic_nonlinear_optics_five_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_quadratic_nonlinear_optics_five_laws (v1)`
- **Proof Package Generated:** `2026-12-29 08:06:02 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cecf2d9c60fe3a2ee83bde54a6f77da48da06489f216916124d0c7af43ad05c3`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 08:05:56 UTC** (signed by DigiCert, serial `0x6876D834178B5BE0E3BC8AD1EBBC8C5D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982133 at 2026-12-29 08:17:40 UTC** (block hash `0000000000000000000132898fd2b96a6bc5f86346216729423ed644ab9f8f25`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `quadratic_nonlinear_optics_five_laws_v1.pdf` | 1,041,906 | `654ca398f69f0737673cb835115b9cb84655415ddd0f3d47938e82c2905262cd` |
| `quadratic_nonlinear_optics_five_laws_v1.tex` | 255,141 | `4271a459f48be87a735f6fef6c0bc974fab3a75662f8918783e324145fb7c2f4` |
| `quadratic_nonlinear_optics_five_laws_v1_source.zip` | 260,376 | `cf875e40f8ea107ab0387d4475d5eaf89fdb4825fe34af0e2c5113d85bca99ef` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cecf2d9c60fe3a2ee83bde54a6f77da48da06489f216916124d0c7af43ad05c3`) at **`2026-12-29 08:05:56 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `quadratic_nonlinear_optics_five_laws_v1.pdf.tsr` certifies `quadratic_nonlinear_optics_five_laws_v1.pdf` (SHA-256 `654ca398f69f0737673cb835115b9cb84655415ddd0f3d47938e82c2905262cd`) at **`2026-12-29 08:05:56 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cecf2d9c60fe3a2ee83bde54a6f77da48da06489f216916124d0c7af43ad05c3`) — **Confirmed in Bitcoin block #982133 at `2026-12-29 08:17:40 UTC`** (block `0000000000000000000132898fd2b96a6bc5f86346216729423ed644ab9f8f25`).
- **OpenTimestamps (`.ots`):** `quadratic_nonlinear_optics_five_laws_v1.pdf.ots` certifies `quadratic_nonlinear_optics_five_laws_v1.pdf` (SHA-256 `654ca398f69f0737673cb835115b9cb84655415ddd0f3d47938e82c2905262cd`) — **Confirmed in Bitcoin block #982133 at `2026-12-29 08:17:40 UTC`** (block `0000000000000000000132898fd2b96a6bc5f86346216729423ed644ab9f8f25`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25744628
- **GitHub:** https://github.com/david44hello/paper_quadratic_nonlinear_optics_five_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25744628`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_quadratic_nonlinear_optics_five_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_quadratic_nonlinear_optics_five_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_quadratic_nonlinear_optics_five_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `quadratic_nonlinear_optics_five_laws_v1.pdf` and `quadratic_nonlinear_optics_five_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
