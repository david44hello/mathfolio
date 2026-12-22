# Cryptographic Timestamp Proof — paper_l1-coarse-baum-connes-generalized-bost-conjectures (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_l1-coarse-baum-connes-generalized-bost-conjectures (v1)`
- **Proof Package Generated:** `2026-12-20 08:43:49 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3fefd3e600c50d92e8027f2567bd4620c2d756bc9f801b9d7bf1a85ba46ae8dd`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-20 08:43:43 UTC** (signed by DigiCert, serial `0xAC53A175A30E33F3C15ECF1B0FA149E7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #980908 at 2026-12-20 10:03:51 UTC** (block hash `0000000000000000000131c9c02f1ce0dc85294fc6cf11e51a71fa3cd6c29f52`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `l1_coarse_baum_connes_generalized_bost_conjectures_v1.pdf` | 542,564 | `dae0ff6019f084729a89a8fca55a00d699bd138d635767989705455c733c5bb0` |
| `l1_coarse_baum_connes_generalized_bost_conjectures_v1_source.zip` | 39,958 | `be79960189dd823ff07fb7015e283fd687fbef9b7f1078c114ec35820d7a9f61` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3fefd3e600c50d92e8027f2567bd4620c2d756bc9f801b9d7bf1a85ba46ae8dd`) at **`2026-12-20 08:43:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `l1_coarse_baum_connes_generalized_bost_conjectures_v1.pdf.tsr` certifies `l1_coarse_baum_connes_generalized_bost_conjectures_v1.pdf` (SHA-256 `dae0ff6019f084729a89a8fca55a00d699bd138d635767989705455c733c5bb0`) at **`2026-12-20 08:43:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3fefd3e600c50d92e8027f2567bd4620c2d756bc9f801b9d7bf1a85ba46ae8dd`) — **Confirmed in Bitcoin block #980908 at `2026-12-20 10:03:51 UTC`** (block `0000000000000000000131c9c02f1ce0dc85294fc6cf11e51a71fa3cd6c29f52`).
- **OpenTimestamps (`.ots`):** `l1_coarse_baum_connes_generalized_bost_conjectures_v1.pdf.ots` certifies `l1_coarse_baum_connes_generalized_bost_conjectures_v1.pdf` (SHA-256 `dae0ff6019f084729a89a8fca55a00d699bd138d635767989705455c733c5bb0`) — **Confirmed in Bitcoin block #980908 at `2026-12-20 10:03:51 UTC`** (block `0000000000000000000131c9c02f1ce0dc85294fc6cf11e51a71fa3cd6c29f52`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25444082
- **GitHub:** https://github.com/david44hello/paper_l1-coarse-baum-connes-generalized-bost-conjectures/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25444082`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_l1-coarse-baum-connes-generalized-bost-conjectures/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_l1-coarse-baum-connes-generalized-bost-conjectures`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_l1-coarse-baum-connes-generalized-bost-conjectures (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `l1_coarse_baum_connes_generalized_bost_conjectures_v1.pdf` and `l1_coarse_baum_connes_generalized_bost_conjectures_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
