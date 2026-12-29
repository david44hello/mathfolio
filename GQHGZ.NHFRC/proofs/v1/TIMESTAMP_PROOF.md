# Cryptographic Timestamp Proof — paper_hard_spheres_euler_shocks (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_spheres_euler_shocks (v1)`
- **Proof Package Generated:** `2026-12-29 03:18:06 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4121c9974cdcb8067a61f07e4802cd7cfc5d6a79378f013fba8a80dc8ce52833`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 03:18:00 UTC** (signed by DigiCert, serial `0xDD760E12F92A7071BC3DBC5574EC693A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 03:18 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hard_spheres_euler_shocks_v1.pdf` | 842,532 | `354210f0b5a0153aca9fe0c3eeb2955d8d4317fcd7e37b3d7734dbf80db9637e` |
| `hard_spheres_euler_shocks_v1.tex` | 246,702 | `7e91cd1d4779dab83060bc7ffdfedad9e163973e8bafac1fe269ae74914768a3` |
| `hard_spheres_euler_shocks_v1_source.zip` | 66,060 | `f3d4517df871eec6653213c3382a242b5e5403a47695bfe17e86121f7aafddc2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4121c9974cdcb8067a61f07e4802cd7cfc5d6a79378f013fba8a80dc8ce52833`) at **`2026-12-29 03:18:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hard_spheres_euler_shocks_v1.pdf.tsr` certifies `hard_spheres_euler_shocks_v1.pdf` (SHA-256 `354210f0b5a0153aca9fe0c3eeb2955d8d4317fcd7e37b3d7734dbf80db9637e`) at **`2026-12-29 03:18:00 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4121c9974cdcb8067a61f07e4802cd7cfc5d6a79378f013fba8a80dc8ce52833`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hard_spheres_euler_shocks_v1.pdf.ots` certifies `hard_spheres_euler_shocks_v1.pdf` (SHA-256 `354210f0b5a0153aca9fe0c3eeb2955d8d4317fcd7e37b3d7734dbf80db9637e`) — **Pending Bitcoin confirmation — submitted 2026-12-29 03:18 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25736539
- **GitHub:** https://github.com/david44hello/paper_hard_spheres_euler_shocks/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25736539`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_spheres_euler_shocks/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_spheres_euler_shocks`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_spheres_euler_shocks (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hard_spheres_euler_shocks_v1.pdf` and `hard_spheres_euler_shocks_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
