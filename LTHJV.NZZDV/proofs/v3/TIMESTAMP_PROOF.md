# Cryptographic Timestamp Proof — paper_polya_initial_ranks_high_dimension (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_initial_ranks_high_dimension (v3)`
- **Proof Package Generated:** `2026-12-27 13:45:32 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `caee55a65179f67965eb5792b8b7594958a923c4e80ff8dc1992e0291377ade1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 13:45:25 UTC** (signed by DigiCert, serial `0x561597D124F45CF37019B9ABA37E0C9C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 13:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_initial_ranks_high_dimension_v3.pdf` | 528,398 | `8824125ca3816e74ffcba4b752e160ca81cbf73afef3371f8dc1c9a5014e260e` |
| `polya_initial_ranks_high_dimension_v3.tex` | 90,361 | `0ea5b655ab9b278b076edf241215c62ca593a5ba19794c85335602c73078811e` |
| `polya_initial_ranks_high_dimension_v3_source.zip` | 33,535 | `de0d5f5cf97414bfbe5983f85a59a6e3d3705e6990332013112d656992a015b1` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `caee55a65179f67965eb5792b8b7594958a923c4e80ff8dc1992e0291377ade1`) at **`2026-12-27 13:45:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_initial_ranks_high_dimension_v3.pdf.tsr` certifies `polya_initial_ranks_high_dimension_v3.pdf` (SHA-256 `8824125ca3816e74ffcba4b752e160ca81cbf73afef3371f8dc1c9a5014e260e`) at **`2026-12-27 13:45:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `caee55a65179f67965eb5792b8b7594958a923c4e80ff8dc1992e0291377ade1`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polya_initial_ranks_high_dimension_v3.pdf.ots` certifies `polya_initial_ranks_high_dimension_v3.pdf` (SHA-256 `8824125ca3816e74ffcba4b752e160ca81cbf73afef3371f8dc1c9a5014e260e`) — **Pending Bitcoin confirmation — submitted 2026-12-27 13:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25688167
- **GitHub:** https://github.com/david44hello/paper_polya_initial_ranks_high_dimension/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25688167`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_initial_ranks_high_dimension/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_initial_ranks_high_dimension`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_initial_ranks_high_dimension (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_initial_ranks_high_dimension_v3.pdf` and `polya_initial_ranks_high_dimension_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
