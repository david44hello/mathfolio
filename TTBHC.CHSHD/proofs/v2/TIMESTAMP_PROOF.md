# Cryptographic Timestamp Proof — paper_uniformly_convex_flow_blowup (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_uniformly_convex_flow_blowup (v2)`
- **Proof Package Generated:** `2026-12-31 15:15:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e6aa21556be438c3b2e7f260de17d839ca8a89b771afd5f5febe00d700bdf0b8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 15:15:07 UTC** (signed by DigiCert, serial `0x419BAD714AA92593BF6ACAAF46DCCD0B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 15:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `uniformly_convex_flow_blowup_v2.pdf` | 607,612 | `5d1e8131b12a106b7c2d55a5bbadb771b56061b3d6033c3f8077051de5ae5a71` |
| `uniformly_convex_flow_blowup_v2.tex` | 67,869 | `f667465e63b4252a32342cb296ccf37ace130f5815fafdadbe0c3ae8000c0b17` |
| `uniformly_convex_flow_blowup_v2_source.zip` | 118,220 | `32bb65e1a8dce082c34fc03c54ee38f9f04098fe66b5102b739d4b97e24197a8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e6aa21556be438c3b2e7f260de17d839ca8a89b771afd5f5febe00d700bdf0b8`) at **`2026-12-31 15:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `uniformly_convex_flow_blowup_v2.pdf.tsr` certifies `uniformly_convex_flow_blowup_v2.pdf` (SHA-256 `5d1e8131b12a106b7c2d55a5bbadb771b56061b3d6033c3f8077051de5ae5a71`) at **`2026-12-31 15:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e6aa21556be438c3b2e7f260de17d839ca8a89b771afd5f5febe00d700bdf0b8`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `uniformly_convex_flow_blowup_v2.pdf.ots` certifies `uniformly_convex_flow_blowup_v2.pdf` (SHA-256 `5d1e8131b12a106b7c2d55a5bbadb771b56061b3d6033c3f8077051de5ae5a71`) — **Pending Bitcoin confirmation — submitted 2026-12-31 15:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25837756
- **GitHub:** https://github.com/david44hello/paper_uniformly_convex_flow_blowup/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25837756`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_uniformly_convex_flow_blowup/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_uniformly_convex_flow_blowup`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_uniformly_convex_flow_blowup (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `uniformly_convex_flow_blowup_v2.pdf` and `uniformly_convex_flow_blowup_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
