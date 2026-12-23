# Cryptographic Timestamp Proof — paper_reversible-finsler-geodesics (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_reversible-finsler-geodesics (v4)`
- **Proof Package Generated:** `2026-12-23 03:21:16 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `799db38a78fb17ad54e20fe684e67cd03810a0d3a1483888e7c6793fcab3199b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 03:21:10 UTC** (signed by DigiCert, serial `0xFDADAA4A909EABB48B1C8B60F342E19E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 03:21 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `reversible_finsler_geodesics_v4_frozen.pdf` | 893,071 | `1a2f3dda325000493512ab9dec2f42513372e22cdae207f4cbd54d082371fd3b` |
| `reversible_finsler_geodesics_v4.tex` | 163,292 | `08cb5cc758e02355e1f19c1056dfe7b31d8b2f3972b9f1b71fb8681554e66b6a` |
| `reversible_finsler_geodesics_v4_source.zip` | 50,300 | `049eb8f10a1cc189164f4d56859f2ae000fd0e131250808b6f27e08ee43b00f0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `799db38a78fb17ad54e20fe684e67cd03810a0d3a1483888e7c6793fcab3199b`) at **`2026-12-23 03:21:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `reversible_finsler_geodesics_v4_frozen.pdf.tsr` certifies `reversible_finsler_geodesics_v4_frozen.pdf` (SHA-256 `1a2f3dda325000493512ab9dec2f42513372e22cdae207f4cbd54d082371fd3b`) at **`2026-12-23 03:21:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `799db38a78fb17ad54e20fe684e67cd03810a0d3a1483888e7c6793fcab3199b`) — **Pending Bitcoin confirmation — submitted 2026-12-23 03:21 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `reversible_finsler_geodesics_v4_frozen.pdf.ots` certifies `reversible_finsler_geodesics_v4_frozen.pdf` (SHA-256 `1a2f3dda325000493512ab9dec2f42513372e22cdae207f4cbd54d082371fd3b`) — **Pending Bitcoin confirmation — submitted 2026-12-23 03:21 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25550558
- **GitHub:** https://github.com/david44hello/paper_reversible-finsler-geodesics/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25550558`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_reversible-finsler-geodesics/tree/v4`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_reversible-finsler-geodesics`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_reversible-finsler-geodesics (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `reversible_finsler_geodesics_v4_frozen.pdf` and `reversible_finsler_geodesics_v4_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
