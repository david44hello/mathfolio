# Cryptographic Timestamp Proof — paper_hard_sphere_gas_follows_euler (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_sphere_gas_follows_euler (v2)`
- **Proof Package Generated:** `2026-12-30 15:10:17 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8197bf597af5cc8a2cbeae6093cf8fb4a27aa615afc3fe1e3f97be6568f3024a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 15:10:10 UTC** (signed by DigiCert, serial `0x275A7E008342D19CFCA133709FB4A843`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 15:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hard_sphere_gas_follows_euler_v2.pdf` | 1,148,400 | `934aa65f8ebabbbec978641901725bde6faf750e654656caf7341c27602364c8` |
| `hard_sphere_gas_follows_euler_v2.tex` | 410,614 | `9f4f5d52cddeb2d2fb59db905efe71372e175b239f5377ee2bfad17d9510ddd7` |
| `hard_sphere_gas_follows_euler_v2_source.zip` | 115,886 | `4bdd4b7e5b1a801f1b9ba871f097d35fff447eb3ba27ff4560e9176853b0be73` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8197bf597af5cc8a2cbeae6093cf8fb4a27aa615afc3fe1e3f97be6568f3024a`) at **`2026-12-30 15:10:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hard_sphere_gas_follows_euler_v2.pdf.tsr` certifies `hard_sphere_gas_follows_euler_v2.pdf` (SHA-256 `934aa65f8ebabbbec978641901725bde6faf750e654656caf7341c27602364c8`) at **`2026-12-30 15:10:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8197bf597af5cc8a2cbeae6093cf8fb4a27aa615afc3fe1e3f97be6568f3024a`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hard_sphere_gas_follows_euler_v2.pdf.ots` certifies `hard_sphere_gas_follows_euler_v2.pdf` (SHA-256 `934aa65f8ebabbbec978641901725bde6faf750e654656caf7341c27602364c8`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25790940
- **GitHub:** https://github.com/david44hello/paper_hard_sphere_gas_follows_euler/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25790940`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_sphere_gas_follows_euler/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_sphere_gas_follows_euler`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_sphere_gas_follows_euler (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hard_sphere_gas_follows_euler_v2.pdf` and `hard_sphere_gas_follows_euler_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
