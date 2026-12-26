# Cryptographic Timestamp Proof — paper_energy-of-doped-holes-hubbard-model (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_energy-of-doped-holes-hubbard-model (v2)`
- **Proof Package Generated:** `2026-12-26 18:45:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5aa2e8e8ead7a0f087e44307520dc1eefeabe74ccd4c0b463f4c996bd1a0c18e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 18:45:20 UTC** (signed by DigiCert, serial `0x34AF4CC7A4C6C4150D7E1D23D4859B81`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 18:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `energy_of_doped_holes_hubbard_model_v2.pdf` | 509,679 | `dee95e366091d8bdcc8d694344cc09128d8669fa88e793792c6e9881501bed13` |
| `energy_of_doped_holes_hubbard_model_v2.tex` | 75,052 | `ef19f47d445922e4ec766b63cc8d531a0d102b53a516aecbbbdc66bf642b40f4` |
| `energy_of_doped_holes_hubbard_model_v2_source.zip` | 24,191 | `8c195e463a9ab1902794ae10dbfb1db66a00be05cd0a572bce6bd849bc3dc2e5` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5aa2e8e8ead7a0f087e44307520dc1eefeabe74ccd4c0b463f4c996bd1a0c18e`) at **`2026-12-26 18:45:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `energy_of_doped_holes_hubbard_model_v2.pdf.tsr` certifies `energy_of_doped_holes_hubbard_model_v2.pdf` (SHA-256 `dee95e366091d8bdcc8d694344cc09128d8669fa88e793792c6e9881501bed13`) at **`2026-12-26 18:45:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5aa2e8e8ead7a0f087e44307520dc1eefeabe74ccd4c0b463f4c996bd1a0c18e`) — **Pending Bitcoin confirmation — submitted 2026-12-26 18:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `energy_of_doped_holes_hubbard_model_v2.pdf.ots` certifies `energy_of_doped_holes_hubbard_model_v2.pdf` (SHA-256 `dee95e366091d8bdcc8d694344cc09128d8669fa88e793792c6e9881501bed13`) — **Pending Bitcoin confirmation — submitted 2026-12-26 18:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25665073
- **GitHub:** https://github.com/david44hello/paper_energy-of-doped-holes-hubbard-model/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25665073`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_energy-of-doped-holes-hubbard-model/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_energy-of-doped-holes-hubbard-model`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_energy-of-doped-holes-hubbard-model (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `energy_of_doped_holes_hubbard_model_v2.pdf` and `energy_of_doped_holes_hubbard_model_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
