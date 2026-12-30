# Cryptographic Timestamp Proof — paper_d4_sampling_equality_lattice_inclusion (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_d4_sampling_equality_lattice_inclusion (v1)`
- **Proof Package Generated:** `2026-12-30 06:40:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f3859089929d3f4ca0fa1e3000422529aacdaa2c70abf008f7ed7959f408fdd5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 06:40:07 UTC** (signed by DigiCert, serial `0x8D0F960790DB63AA1E9C33AA11D18A2D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 06:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `d4_sampling_equality_lattice_inclusion_v1.pdf` | 648,564 | `c0154dfaccaf190a1fd21a386a7d90ab0ef26a2125f287ed5a73d37ba59c6771` |
| `d4_sampling_equality_lattice_inclusion_v1.tex` | 158,321 | `576c9ebe46a33128f86684db9a7656c55932f629db548c4c50606452324ad299` |
| `d4_sampling_equality_lattice_inclusion_v1_source.zip` | 50,510 | `766eddece902c659070136e32381878e669bd70c44dd2b8a36382432aaa4fc6f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f3859089929d3f4ca0fa1e3000422529aacdaa2c70abf008f7ed7959f408fdd5`) at **`2026-12-30 06:40:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `d4_sampling_equality_lattice_inclusion_v1.pdf.tsr` certifies `d4_sampling_equality_lattice_inclusion_v1.pdf` (SHA-256 `c0154dfaccaf190a1fd21a386a7d90ab0ef26a2125f287ed5a73d37ba59c6771`) at **`2026-12-30 06:40:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f3859089929d3f4ca0fa1e3000422529aacdaa2c70abf008f7ed7959f408fdd5`) — **Pending Bitcoin confirmation — submitted 2026-12-30 06:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `d4_sampling_equality_lattice_inclusion_v1.pdf.ots` certifies `d4_sampling_equality_lattice_inclusion_v1.pdf` (SHA-256 `c0154dfaccaf190a1fd21a386a7d90ab0ef26a2125f287ed5a73d37ba59c6771`) — **Pending Bitcoin confirmation — submitted 2026-12-30 06:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25780678
- **GitHub:** https://github.com/david44hello/paper_d4_sampling_equality_lattice_inclusion/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25780678`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_d4_sampling_equality_lattice_inclusion/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_d4_sampling_equality_lattice_inclusion`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_d4_sampling_equality_lattice_inclusion (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `d4_sampling_equality_lattice_inclusion_v1.pdf` and `d4_sampling_equality_lattice_inclusion_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
