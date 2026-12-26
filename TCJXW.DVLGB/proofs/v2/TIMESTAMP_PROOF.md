# Cryptographic Timestamp Proof — paper_elastic_minimizers_euler_lagrange (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_elastic_minimizers_euler_lagrange (v2)`
- **Proof Package Generated:** `2026-12-26 10:06:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `19ffd96ca4650dafdda4461a8938044c1c710df00914b463a0d8b51dd0cd1a04`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 10:06:29 UTC** (signed by DigiCert, serial `0xC2D1B06D07894FAB10A934EA1A595C90`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 10:06 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `elastic_minimizers_euler_lagrange_v2.pdf` | 446,600 | `53aafa10003125fa0c1306b930e55a83e60120e019b900a2947333ae34fda3f4` |
| `elastic_minimizers_euler_lagrange_v2.tex` | 60,519 | `d47377730a798d2d670815674f08ce9facf6525b547caf215a3c8e3c569d9811` |
| `elastic_minimizers_euler_lagrange_v2_source.zip` | 20,818 | `29c3dd26ddf4d2dae7e9ad3b4225930600e79ce77df24ce624f4cf18fdf585c2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `19ffd96ca4650dafdda4461a8938044c1c710df00914b463a0d8b51dd0cd1a04`) at **`2026-12-26 10:06:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `elastic_minimizers_euler_lagrange_v2.pdf.tsr` certifies `elastic_minimizers_euler_lagrange_v2.pdf` (SHA-256 `53aafa10003125fa0c1306b930e55a83e60120e019b900a2947333ae34fda3f4`) at **`2026-12-26 10:06:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `19ffd96ca4650dafdda4461a8938044c1c710df00914b463a0d8b51dd0cd1a04`) — **Pending Bitcoin confirmation — submitted 2026-12-26 10:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `elastic_minimizers_euler_lagrange_v2.pdf.ots` certifies `elastic_minimizers_euler_lagrange_v2.pdf` (SHA-256 `53aafa10003125fa0c1306b930e55a83e60120e019b900a2947333ae34fda3f4`) — **Pending Bitcoin confirmation — submitted 2026-12-26 10:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25653317
- **GitHub:** https://github.com/david44hello/paper_elastic_minimizers_euler_lagrange/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25653317`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_elastic_minimizers_euler_lagrange/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_elastic_minimizers_euler_lagrange`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_elastic_minimizers_euler_lagrange (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `elastic_minimizers_euler_lagrange_v2.pdf` and `elastic_minimizers_euler_lagrange_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
