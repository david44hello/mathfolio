# Cryptographic Timestamp Proof — paper_packing_bounds_dirichlet_overlap (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_packing_bounds_dirichlet_overlap (v1)`
- **Proof Package Generated:** `2026-12-26 19:15:34 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a0b5e463b35bc844e61b761988c1100ca5a554080e66caae4e934dc1d74534bb`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 19:15:28 UTC** (signed by DigiCert, serial `0x3B392FDA35D9E3314F70C6DDB8D81A34`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 19:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `packing_bounds_overlap_v1.pdf` | 508,068 | `39c54a1bbe9bff278fcf1c1c7c48721da8e68854dad624d36fca336c709197c7` |
| `packing_bounds_overlap_v1.tex` | 93,674 | `0d6e0d3f871b14543fc734ac9e085cff388a185adfa328a19b2e530f45734730` |
| `packing_bounds_overlap_v1_source.zip` | 33,841 | `3868b5743b9cb3635b61da665dc199f03c6b4519fd9dce638b496a9acc0eaedf` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a0b5e463b35bc844e61b761988c1100ca5a554080e66caae4e934dc1d74534bb`) at **`2026-12-26 19:15:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `packing_bounds_overlap_v1.pdf.tsr` certifies `packing_bounds_overlap_v1.pdf` (SHA-256 `39c54a1bbe9bff278fcf1c1c7c48721da8e68854dad624d36fca336c709197c7`) at **`2026-12-26 19:15:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a0b5e463b35bc844e61b761988c1100ca5a554080e66caae4e934dc1d74534bb`) — **Pending Bitcoin confirmation — submitted 2026-12-26 19:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `packing_bounds_overlap_v1.pdf.ots` certifies `packing_bounds_overlap_v1.pdf` (SHA-256 `39c54a1bbe9bff278fcf1c1c7c48721da8e68854dad624d36fca336c709197c7`) — **Pending Bitcoin confirmation — submitted 2026-12-26 19:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25665551
- **GitHub:** https://github.com/david44hello/paper_packing_bounds_dirichlet_overlap/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25665551`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_packing_bounds_dirichlet_overlap/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_packing_bounds_dirichlet_overlap`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_packing_bounds_dirichlet_overlap (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `packing_bounds_overlap_v1.pdf` and `packing_bounds_overlap_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
