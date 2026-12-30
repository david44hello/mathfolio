# Cryptographic Timestamp Proof — paper_discrepancy_walks_irrational_rotations (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_discrepancy_walks_irrational_rotations (v1)`
- **Proof Package Generated:** `2026-12-30 03:10:56 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `27f5468f2be44189ed1048e62954c1ebce0e8374081ba90ab45e410e44ebb8d6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 03:10:50 UTC** (signed by DigiCert, serial `0x039F8F4876B416919C2CCCE16AF11DEC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 03:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `discrepancy_walks_irrational_rotations_v1.pdf` | 432,274 | `e46a90a2ded3cae36b14c72a3a8abf16e98d2676938021b152c5d3e19aee913b` |
| `discrepancy_walks_irrational_rotations_v1.tex` | 38,991 | `c632c6ee539754165efcd673b60ab9b85428fd4979164d0df53c7bfa2400035c` |
| `discrepancy_walks_irrational_rotations_v1_source.zip` | 14,839 | `940383068ace7a6e7c7a922bc49445dd4aac32b5721eca1daa354391e9e3a209` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `27f5468f2be44189ed1048e62954c1ebce0e8374081ba90ab45e410e44ebb8d6`) at **`2026-12-30 03:10:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `discrepancy_walks_irrational_rotations_v1.pdf.tsr` certifies `discrepancy_walks_irrational_rotations_v1.pdf` (SHA-256 `e46a90a2ded3cae36b14c72a3a8abf16e98d2676938021b152c5d3e19aee913b`) at **`2026-12-30 03:10:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `27f5468f2be44189ed1048e62954c1ebce0e8374081ba90ab45e410e44ebb8d6`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `discrepancy_walks_irrational_rotations_v1.pdf.ots` certifies `discrepancy_walks_irrational_rotations_v1.pdf` (SHA-256 `e46a90a2ded3cae36b14c72a3a8abf16e98d2676938021b152c5d3e19aee913b`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25774295
- **GitHub:** https://github.com/david44hello/paper_discrepancy_walks_irrational_rotations/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25774295`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_discrepancy_walks_irrational_rotations/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_discrepancy_walks_irrational_rotations`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_discrepancy_walks_irrational_rotations (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `discrepancy_walks_irrational_rotations_v1.pdf` and `discrepancy_walks_irrational_rotations_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
