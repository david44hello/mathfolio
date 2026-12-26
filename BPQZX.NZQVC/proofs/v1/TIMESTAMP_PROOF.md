# Cryptographic Timestamp Proof — paper_polyakov_mass_gap_2d_on_models (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polyakov_mass_gap_2d_on_models (v1)`
- **Proof Package Generated:** `2026-12-26 06:26:56 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8eaa576d2b9e7379c1bdab0aebcd81c2b40bca9aeba3f11f291e92164e1cfa2e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 06:26:50 UTC** (signed by DigiCert, serial `0xF4F8CED0338B8B534F95610398AB0A3D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 06:26 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polyakov_mass_gap_2d_on_models_v1.pdf` | 1,330,106 | `8ae13562623966397bf7c0b3ee175d7d90470ea90f622086db7f3adf5535ca16` |
| `polyakov_mass_gap_2d_on_models_v1.tex` | 497,720 | `ece4c512f1b97895ec45fd06c3886878bd86331593422673a7d3f0ffc7da0f55` |
| `polyakov_mass_gap_2d_on_models_v1_source.zip` | 146,802 | `a0367ef3f54e6acab89c00e2d7466ec08ec54babf382419890c058a3afaebc44` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8eaa576d2b9e7379c1bdab0aebcd81c2b40bca9aeba3f11f291e92164e1cfa2e`) at **`2026-12-26 06:26:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polyakov_mass_gap_2d_on_models_v1.pdf.tsr` certifies `polyakov_mass_gap_2d_on_models_v1.pdf` (SHA-256 `8ae13562623966397bf7c0b3ee175d7d90470ea90f622086db7f3adf5535ca16`) at **`2026-12-26 06:26:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8eaa576d2b9e7379c1bdab0aebcd81c2b40bca9aeba3f11f291e92164e1cfa2e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 06:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polyakov_mass_gap_2d_on_models_v1.pdf.ots` certifies `polyakov_mass_gap_2d_on_models_v1.pdf` (SHA-256 `8ae13562623966397bf7c0b3ee175d7d90470ea90f622086db7f3adf5535ca16`) — **Pending Bitcoin confirmation — submitted 2026-12-26 06:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25648945
- **GitHub:** https://github.com/david44hello/paper_polyakov_mass_gap_2d_on_models/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25648945`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polyakov_mass_gap_2d_on_models/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polyakov_mass_gap_2d_on_models`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polyakov_mass_gap_2d_on_models (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polyakov_mass_gap_2d_on_models_v1.pdf` and `polyakov_mass_gap_2d_on_models_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
