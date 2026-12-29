# Cryptographic Timestamp Proof — paper_viscous_flow_obstacles_lamb_oseen_vortex (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_viscous_flow_obstacles_lamb_oseen_vortex (v1)`
- **Proof Package Generated:** `2026-12-29 21:50:10 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c02c5167ba374a52e04433b7198ee9916d54245b7d14f27e1fb6b36d2ec1dcfe`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 21:50:09 UTC** (signed by DigiCert, serial `0x4E408D5D6AF620FFDA957AB0261D9C6A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 21:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `viscous_flow_obstacles_lamb_oseen_vortex_v1.pdf` | 407,667 | `0b6293b7eb458bb985bb91544f0480612b8848e7faf3902a1b04712bbb7af8b5` |
| `viscous_flow_obstacles_lamb_oseen_vortex_v1.tex` | 33,441 | `58f49e1eb407327d3121abdf5d4d6cd655f7b6c075571e0f9838eb736c094c84` |
| `viscous_flow_obstacles_lamb_oseen_vortex_v1_source.zip` | 12,442 | `23b84d6e96198e9af40f1a30de53074b2c8db2de9328168b926b640fbbad9524` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c02c5167ba374a52e04433b7198ee9916d54245b7d14f27e1fb6b36d2ec1dcfe`) at **`2026-12-29 21:50:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `viscous_flow_obstacles_lamb_oseen_vortex_v1.pdf.tsr` certifies `viscous_flow_obstacles_lamb_oseen_vortex_v1.pdf` (SHA-256 `0b6293b7eb458bb985bb91544f0480612b8848e7faf3902a1b04712bbb7af8b5`) at **`2026-12-29 21:50:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c02c5167ba374a52e04433b7198ee9916d54245b7d14f27e1fb6b36d2ec1dcfe`) — **Pending Bitcoin confirmation — submitted 2026-12-29 21:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `viscous_flow_obstacles_lamb_oseen_vortex_v1.pdf.ots` certifies `viscous_flow_obstacles_lamb_oseen_vortex_v1.pdf` (SHA-256 `0b6293b7eb458bb985bb91544f0480612b8848e7faf3902a1b04712bbb7af8b5`) — **Pending Bitcoin confirmation — submitted 2026-12-29 21:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25769930
- **GitHub:** https://github.com/david44hello/paper_viscous_flow_obstacles_lamb_oseen_vortex/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25769930`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_viscous_flow_obstacles_lamb_oseen_vortex/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_viscous_flow_obstacles_lamb_oseen_vortex`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_viscous_flow_obstacles_lamb_oseen_vortex (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `viscous_flow_obstacles_lamb_oseen_vortex_v1.pdf` and `viscous_flow_obstacles_lamb_oseen_vortex_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
