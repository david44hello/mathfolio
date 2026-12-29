# Cryptographic Timestamp Proof — paper_nested_vortices_unbounded_speed (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_nested_vortices_unbounded_speed (v1)`
- **Proof Package Generated:** `2026-12-29 22:35:11 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6e31899cc0b50bb90bbbd23f7e70f272af2aea2e3bdc0a8f984ffe2ea1e56691`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 22:35:09 UTC** (signed by DigiCert, serial `0x99DF879CBE57B060A72CF65E52D826C3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 22:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `nested_vortices_unbounded_speed_v1.pdf` | 443,917 | `3d9c636d52f29286aa2180a82f76c1295caa999dd5ba4c44771cc35e9355bf04` |
| `nested_vortices_unbounded_speed_v1.tex` | 46,599 | `c4211a47ea681eba9e0048bdc5af73ca11fafa088813e82fbac983e6fa1470f9` |
| `nested_vortices_unbounded_speed_v1_source.zip` | 17,143 | `7249bb9365d7c9ad20c6edf0dc122130c5370f6e0c93bb1bad5e9357aab2853d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6e31899cc0b50bb90bbbd23f7e70f272af2aea2e3bdc0a8f984ffe2ea1e56691`) at **`2026-12-29 22:35:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `nested_vortices_unbounded_speed_v1.pdf.tsr` certifies `nested_vortices_unbounded_speed_v1.pdf` (SHA-256 `3d9c636d52f29286aa2180a82f76c1295caa999dd5ba4c44771cc35e9355bf04`) at **`2026-12-29 22:35:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6e31899cc0b50bb90bbbd23f7e70f272af2aea2e3bdc0a8f984ffe2ea1e56691`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `nested_vortices_unbounded_speed_v1.pdf.ots` certifies `nested_vortices_unbounded_speed_v1.pdf` (SHA-256 `3d9c636d52f29286aa2180a82f76c1295caa999dd5ba4c44771cc35e9355bf04`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25770134
- **GitHub:** https://github.com/david44hello/paper_nested_vortices_unbounded_speed/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25770134`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_nested_vortices_unbounded_speed/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_nested_vortices_unbounded_speed`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_nested_vortices_unbounded_speed (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `nested_vortices_unbounded_speed_v1.pdf` and `nested_vortices_unbounded_speed_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
