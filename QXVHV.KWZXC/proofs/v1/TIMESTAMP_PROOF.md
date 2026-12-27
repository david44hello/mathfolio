# Cryptographic Timestamp Proof — paper_hausdorff_gauges_nikodym_kakeya (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hausdorff_gauges_nikodym_kakeya (v1)`
- **Proof Package Generated:** `2026-12-27 01:20:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c6940a2d44d9693149ef78b5dc0f2d1585b6a959142d58f7da8abf902125b5d2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 01:20:19 UTC** (signed by DigiCert, serial `0xE0786593A8C65033268FB532C4E1EA46`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 01:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hausdorff_gauges_nikodym_kakeya_v1.pdf` | 447,050 | `fbb60cf4711a246544a8785e5feaae1758eb65ba6ea79337bef5e327491618c4` |
| `hausdorff_gauges_nikodym_kakeya_v1.tex` | 32,398 | `291b4e69d99b8c33f0c63ce80bcc24f02167646c01401399bb28a56a66ed2923` |
| `hausdorff_gauges_nikodym_kakeya_v1_source.zip` | 12,938 | `5a30b0f08bd2f6762c105488498cdcedc92bd7655627d6edd69587b079385141` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c6940a2d44d9693149ef78b5dc0f2d1585b6a959142d58f7da8abf902125b5d2`) at **`2026-12-27 01:20:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hausdorff_gauges_nikodym_kakeya_v1.pdf.tsr` certifies `hausdorff_gauges_nikodym_kakeya_v1.pdf` (SHA-256 `fbb60cf4711a246544a8785e5feaae1758eb65ba6ea79337bef5e327491618c4`) at **`2026-12-27 01:20:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c6940a2d44d9693149ef78b5dc0f2d1585b6a959142d58f7da8abf902125b5d2`) — **Pending Bitcoin confirmation — submitted 2026-12-27 01:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hausdorff_gauges_nikodym_kakeya_v1.pdf.ots` certifies `hausdorff_gauges_nikodym_kakeya_v1.pdf` (SHA-256 `fbb60cf4711a246544a8785e5feaae1758eb65ba6ea79337bef5e327491618c4`) — **Pending Bitcoin confirmation — submitted 2026-12-27 01:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25672152
- **GitHub:** https://github.com/david44hello/paper_hausdorff_gauges_nikodym_kakeya/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25672152`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hausdorff_gauges_nikodym_kakeya/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hausdorff_gauges_nikodym_kakeya`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hausdorff_gauges_nikodym_kakeya (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hausdorff_gauges_nikodym_kakeya_v1.pdf` and `hausdorff_gauges_nikodym_kakeya_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
