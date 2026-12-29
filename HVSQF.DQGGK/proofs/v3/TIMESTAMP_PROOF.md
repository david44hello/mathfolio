# Cryptographic Timestamp Proof — paper_weighted_extremal_metrics_kahler_classes (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_weighted_extremal_metrics_kahler_classes (v3)`
- **Proof Package Generated:** `2026-12-29 09:55:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1d143ba5fdf64ff9ee530b84c33b5b4fcc02b45bd6a71b16ada6e6729d7672e2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:55:27 UTC** (signed by DigiCert, serial `0x4F8F7F70B7B9AECBBD51BB0C78F9CBEE`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weighted_extremal_metrics_kahler_classes_v3.pdf` | 764,758 | `d53f0f6c4495153bd24cc92e9f8d9455928aa4575361c90c6f58bc6e398986a8` |
| `weighted_extremal_metrics_kahler_classes_v3.tex` | 144,352 | `4dac652a67f352807a8ac554d7a840a1dfa8d6279369c2137ce34ad657742b5d` |
| `weighted_extremal_metrics_kahler_classes_v3_source.zip` | 207,888 | `56bcaf27fa9165b087b42c84c3ab2f68527ce1ba4e5e7edc89909b3d8b8522ff` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1d143ba5fdf64ff9ee530b84c33b5b4fcc02b45bd6a71b16ada6e6729d7672e2`) at **`2026-12-29 09:55:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weighted_extremal_metrics_kahler_classes_v3.pdf.tsr` certifies `weighted_extremal_metrics_kahler_classes_v3.pdf` (SHA-256 `d53f0f6c4495153bd24cc92e9f8d9455928aa4575361c90c6f58bc6e398986a8`) at **`2026-12-29 09:55:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1d143ba5fdf64ff9ee530b84c33b5b4fcc02b45bd6a71b16ada6e6729d7672e2`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `weighted_extremal_metrics_kahler_classes_v3.pdf.ots` certifies `weighted_extremal_metrics_kahler_classes_v3.pdf` (SHA-256 `d53f0f6c4495153bd24cc92e9f8d9455928aa4575361c90c6f58bc6e398986a8`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25747769
- **GitHub:** https://github.com/david44hello/paper_weighted_extremal_metrics_kahler_classes/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25747769`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_weighted_extremal_metrics_kahler_classes/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_weighted_extremal_metrics_kahler_classes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_weighted_extremal_metrics_kahler_classes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weighted_extremal_metrics_kahler_classes_v3.pdf` and `weighted_extremal_metrics_kahler_classes_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
