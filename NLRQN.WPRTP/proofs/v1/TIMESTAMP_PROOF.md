# Cryptographic Timestamp Proof — paper_singleton_sections_codimension_two (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_singleton_sections_codimension_two (v1)`
- **Proof Package Generated:** `2026-12-28 22:34:45 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `83a0022e3b527bde886b9b738bf1110267276efb34906affd69095e3c938b8f1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 22:34:38 UTC** (signed by DigiCert, serial `0x166BBD1EE0AA805797AC9787F5F6AA86`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #982074 at 2026-12-28 22:59:35 UTC** (block hash `0000000000000000000094f28b5eb99f41053de82717d7d9b565b591dcac2af9`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `singleton_sections_codimension_two_v1.pdf` | 1,087,830 | `bcef790193bf03cfa370cf2aa21d1614fdc67c4661882de3aedca63d59033aa4` |
| `singleton_sections_codimension_two_v1.tex` | 391,474 | `eda648ae02f706cbba80c32f2dc1d9eaad2babeec39a555e6f7b16203975e17b` |
| `singleton_sections_codimension_two_v1_source.zip` | 137,514 | `4cf2ac2ab4c42a1f5756a943ecd22e49a0dfb1864c3f6489d513ddc45f38052e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `83a0022e3b527bde886b9b738bf1110267276efb34906affd69095e3c938b8f1`) at **`2026-12-28 22:34:38 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `singleton_sections_codimension_two_v1.pdf.tsr` certifies `singleton_sections_codimension_two_v1.pdf` (SHA-256 `bcef790193bf03cfa370cf2aa21d1614fdc67c4661882de3aedca63d59033aa4`) at **`2026-12-28 22:34:38 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `83a0022e3b527bde886b9b738bf1110267276efb34906affd69095e3c938b8f1`) — **Confirmed in Bitcoin block #982074 at `2026-12-28 22:59:35 UTC`** (block `0000000000000000000094f28b5eb99f41053de82717d7d9b565b591dcac2af9`).
- **OpenTimestamps (`.ots`):** `singleton_sections_codimension_two_v1.pdf.ots` certifies `singleton_sections_codimension_two_v1.pdf` (SHA-256 `bcef790193bf03cfa370cf2aa21d1614fdc67c4661882de3aedca63d59033aa4`) — **Confirmed in Bitcoin block #982074 at `2026-12-28 22:59:35 UTC`** (block `0000000000000000000094f28b5eb99f41053de82717d7d9b565b591dcac2af9`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25731254
- **GitHub:** https://github.com/david44hello/paper_singleton_sections_codimension_two/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25731254`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_singleton_sections_codimension_two/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_singleton_sections_codimension_two`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_singleton_sections_codimension_two (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `singleton_sections_codimension_two_v1.pdf` and `singleton_sections_codimension_two_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
