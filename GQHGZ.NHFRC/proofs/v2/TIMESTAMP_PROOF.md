# Cryptographic Timestamp Proof — paper_hard_spheres_euler_shocks (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_spheres_euler_shocks (v2)`
- **Proof Package Generated:** `2026-12-29 09:45:46 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `bda0749260cc14c0da72a4b57f4173014bb1e405dcefef75f2778eef05d4f6fe`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:45:40 UTC** (signed by DigiCert, serial `0x0B89C391444C4182142AFA8233B34725`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hard_spheres_euler_shocks_v2.pdf` | 1,036,988 | `c1acb35fd253a43a925a7e0360afbd371886aa7981b241c0f45554447b9de794` |
| `hard_spheres_euler_shocks_v2.tex` | 271,322 | `28eef9f11e0ea6a53ab7b1bcbbe093bd98b31231af5429246604bf1cc6b7851b` |
| `hard_spheres_euler_shocks_v2_source.zip` | 191,832 | `6af4b82be1c12d75c4f62d7b130731a23c8349397c2ea82781eadf9b7529a070` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `bda0749260cc14c0da72a4b57f4173014bb1e405dcefef75f2778eef05d4f6fe`) at **`2026-12-29 09:45:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hard_spheres_euler_shocks_v2.pdf.tsr` certifies `hard_spheres_euler_shocks_v2.pdf` (SHA-256 `c1acb35fd253a43a925a7e0360afbd371886aa7981b241c0f45554447b9de794`) at **`2026-12-29 09:45:40 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `bda0749260cc14c0da72a4b57f4173014bb1e405dcefef75f2778eef05d4f6fe`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hard_spheres_euler_shocks_v2.pdf.ots` certifies `hard_spheres_euler_shocks_v2.pdf` (SHA-256 `c1acb35fd253a43a925a7e0360afbd371886aa7981b241c0f45554447b9de794`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25747536
- **GitHub:** https://github.com/david44hello/paper_hard_spheres_euler_shocks/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25747536`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_spheres_euler_shocks/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_spheres_euler_shocks`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_spheres_euler_shocks (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hard_spheres_euler_shocks_v2.pdf` and `hard_spheres_euler_shocks_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
