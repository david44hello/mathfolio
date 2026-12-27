# Cryptographic Timestamp Proof — paper_superconductor_current_law (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_superconductor_current_law (v2)`
- **Proof Package Generated:** `2026-12-27 08:15:40 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f6bb50d98b6cd3914ae1b91227f2c96b720eed22c1d5a2cc49c5ee7d84480ba7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 08:15:34 UTC** (signed by DigiCert, serial `0x899985DE0723AFBBC4949481AAD6900F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 08:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `superconductor_current_law_v2.pdf` | 823,027 | `d37e49cfb98d3871938a0f3b1e72c59b6a58456d4510b5d520add8a379b39754` |
| `superconductor_current_law_v2.tex` | 136,263 | `297b8552b6ca789297ced3f627f9aa435050a5caff5ffdfea67b885423095e61` |
| `superconductor_current_law_v2_source.zip` | 118,932 | `e7e569005a4c4a8765525dae8a161784ef573c97833bc0a18c507b43f429242e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f6bb50d98b6cd3914ae1b91227f2c96b720eed22c1d5a2cc49c5ee7d84480ba7`) at **`2026-12-27 08:15:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `superconductor_current_law_v2.pdf.tsr` certifies `superconductor_current_law_v2.pdf` (SHA-256 `d37e49cfb98d3871938a0f3b1e72c59b6a58456d4510b5d520add8a379b39754`) at **`2026-12-27 08:15:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f6bb50d98b6cd3914ae1b91227f2c96b720eed22c1d5a2cc49c5ee7d84480ba7`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `superconductor_current_law_v2.pdf.ots` certifies `superconductor_current_law_v2.pdf` (SHA-256 `d37e49cfb98d3871938a0f3b1e72c59b6a58456d4510b5d520add8a379b39754`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25679256
- **GitHub:** https://github.com/david44hello/paper_superconductor_current_law/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25679256`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_superconductor_current_law/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_superconductor_current_law`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_superconductor_current_law (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `superconductor_current_law_v2.pdf` and `superconductor_current_law_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
