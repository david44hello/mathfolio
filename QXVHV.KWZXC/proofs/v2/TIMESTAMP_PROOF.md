# Cryptographic Timestamp Proof — paper_hausdorff_gauges_nikodym_kakeya (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hausdorff_gauges_nikodym_kakeya (v2)`
- **Proof Package Generated:** `2026-12-28 00:10:54 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6cc5de601f349bae4f348618cfcd66d905f6bc3ef9ad90abb077e01c6a0ea36e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 00:10:48 UTC** (signed by DigiCert, serial `0x9219268E5A2D5F3933478FD63D34AFCD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 00:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hausdorff_gauges_nikodym_kakeya_v2.pdf` | 448,524 | `cd25797ffbe6c1d44426dd2a2466f54c43ec7ac3ab1269ba5d657ddf1cbd03cb` |
| `hausdorff_gauges_nikodym_kakeya_v2.tex` | 33,575 | `9f622f7be046f20ef39ef275ea3991184136c48a931af5ca2775fe47a11a171c` |
| `hausdorff_gauges_nikodym_kakeya_v2_source.zip` | 13,247 | `2e5ab7ae53ae58744a4991ddec5070babbe39791bbc486142078d7de30f90a03` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6cc5de601f349bae4f348618cfcd66d905f6bc3ef9ad90abb077e01c6a0ea36e`) at **`2026-12-28 00:10:48 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hausdorff_gauges_nikodym_kakeya_v2.pdf.tsr` certifies `hausdorff_gauges_nikodym_kakeya_v2.pdf` (SHA-256 `cd25797ffbe6c1d44426dd2a2466f54c43ec7ac3ab1269ba5d657ddf1cbd03cb`) at **`2026-12-28 00:10:48 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6cc5de601f349bae4f348618cfcd66d905f6bc3ef9ad90abb077e01c6a0ea36e`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hausdorff_gauges_nikodym_kakeya_v2.pdf.ots` certifies `hausdorff_gauges_nikodym_kakeya_v2.pdf` (SHA-256 `cd25797ffbe6c1d44426dd2a2466f54c43ec7ac3ab1269ba5d657ddf1cbd03cb`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25700748
- **GitHub:** https://github.com/david44hello/paper_hausdorff_gauges_nikodym_kakeya/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25700748`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hausdorff_gauges_nikodym_kakeya/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hausdorff_gauges_nikodym_kakeya`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hausdorff_gauges_nikodym_kakeya (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hausdorff_gauges_nikodym_kakeya_v2.pdf` and `hausdorff_gauges_nikodym_kakeya_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
