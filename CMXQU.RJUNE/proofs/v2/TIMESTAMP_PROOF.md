# Cryptographic Timestamp Proof — paper_xy_heisenberg_continuous_transition (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_xy_heisenberg_continuous_transition (v2)`
- **Proof Package Generated:** `2026-12-26 07:20:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2ce9f51c5cb999788a85320c5cf66af945a6f3e661daf040ed852ba97ac0e1de`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 07:20:21 UTC** (signed by DigiCert, serial `0x1CF2BBEB25F2603D32C7ECD13ED1A6E8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 07:20 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `xy_heisenberg_continuous_transition_v2.pdf` | 539,837 | `2954dde25d0e69a0105c78e4ad2ebcfe65d9adaa3301c880c89177eb27bf9257` |
| `xy_heisenberg_continuous_transition_v2.tex` | 105,628 | `d02521a28a28a648a8aed9fb3d1f6d1e9508acb6bc40e88705cfe49958b1bd4f` |
| `xy_heisenberg_continuous_transition_v2_source.zip` | 37,150 | `0328b410450bf6763476e30290fd34e71898e53c19cdae6d984bc2b385abc597` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2ce9f51c5cb999788a85320c5cf66af945a6f3e661daf040ed852ba97ac0e1de`) at **`2026-12-26 07:20:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `xy_heisenberg_continuous_transition_v2.pdf.tsr` certifies `xy_heisenberg_continuous_transition_v2.pdf` (SHA-256 `2954dde25d0e69a0105c78e4ad2ebcfe65d9adaa3301c880c89177eb27bf9257`) at **`2026-12-26 07:20:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2ce9f51c5cb999788a85320c5cf66af945a6f3e661daf040ed852ba97ac0e1de`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `xy_heisenberg_continuous_transition_v2.pdf.ots` certifies `xy_heisenberg_continuous_transition_v2.pdf` (SHA-256 `2954dde25d0e69a0105c78e4ad2ebcfe65d9adaa3301c880c89177eb27bf9257`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25649118
- **GitHub:** https://github.com/david44hello/paper_xy_heisenberg_continuous_transition/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25649118`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_xy_heisenberg_continuous_transition/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_xy_heisenberg_continuous_transition`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_xy_heisenberg_continuous_transition (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `xy_heisenberg_continuous_transition_v2.pdf` and `xy_heisenberg_continuous_transition_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
