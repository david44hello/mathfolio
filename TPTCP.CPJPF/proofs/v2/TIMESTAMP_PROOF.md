# Cryptographic Timestamp Proof — paper_navier_stokes_closed_manifold_singular_points (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_navier_stokes_closed_manifold_singular_points (v2)`
- **Proof Package Generated:** `2026-12-26 14:25:41 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a0e49834f30f4de621efc2b7bf936e75b28103129f0a1917a26c0b2e243fc05d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 14:25:34 UTC** (signed by DigiCert, serial `0x6EA8A9AF58E4D015A8F6BEB5F5A5A859`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 14:25 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `navier_stokes_closed_manifold_singular_points_v2.pdf` | 420,422 | `67ce6329507c527495dcc3bb997ddbe1f66ac705771c5e109c47c91ed442975b` |
| `navier_stokes_closed_manifold_singular_points_v2.tex` | 45,059 | `d63571727353d4548f6b726b04d42573d1a9cd81416cb76656ad8ebfc206a180` |
| `navier_stokes_closed_manifold_singular_points_v2_source.zip` | 17,263 | `5317d60a9ace627fb3b1b71323a8cdfcbf21e5f11a6a27cb92ea38f61d9e787c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a0e49834f30f4de621efc2b7bf936e75b28103129f0a1917a26c0b2e243fc05d`) at **`2026-12-26 14:25:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `navier_stokes_closed_manifold_singular_points_v2.pdf.tsr` certifies `navier_stokes_closed_manifold_singular_points_v2.pdf` (SHA-256 `67ce6329507c527495dcc3bb997ddbe1f66ac705771c5e109c47c91ed442975b`) at **`2026-12-26 14:25:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a0e49834f30f4de621efc2b7bf936e75b28103129f0a1917a26c0b2e243fc05d`) — **Pending Bitcoin confirmation — submitted 2026-12-26 14:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `navier_stokes_closed_manifold_singular_points_v2.pdf.ots` certifies `navier_stokes_closed_manifold_singular_points_v2.pdf` (SHA-256 `67ce6329507c527495dcc3bb997ddbe1f66ac705771c5e109c47c91ed442975b`) — **Pending Bitcoin confirmation — submitted 2026-12-26 14:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25658460
- **GitHub:** https://github.com/david44hello/paper_navier_stokes_closed_manifold_singular_points/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25658460`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_navier_stokes_closed_manifold_singular_points/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_navier_stokes_closed_manifold_singular_points`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_navier_stokes_closed_manifold_singular_points (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `navier_stokes_closed_manifold_singular_points_v2.pdf` and `navier_stokes_closed_manifold_singular_points_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
