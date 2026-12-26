# Cryptographic Timestamp Proof — paper_weighted_extremal_metrics_kahler_classes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_weighted_extremal_metrics_kahler_classes (v1)`
- **Proof Package Generated:** `2026-12-26 07:09:24 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c7399fc10271ce5cd3ec1bdd5e84555e50c9199d5a28e06bd061abdd16a972a2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 07:09:18 UTC** (signed by DigiCert, serial `0xF63CDC7772FB42DEFBC67A7C00BA059D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 07:09 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weighted_extremal_metrics_kahler_classes_v1.pdf` | 567,525 | `4f258994adcc282cae74c95fa6ffabf9840863eb668d942a3852bd99283a5ca7` |
| `weighted_extremal_metrics_kahler_classes_v1.tex` | 126,429 | `bfc76ffea6eee1ca15e4c5696728b5d8b31321425a9d54f6bc396720044d9d20` |
| `weighted_extremal_metrics_kahler_classes_v1_source.zip` | 44,155 | `1dd188ec2d375cac5d4ce700caed875b61b36210baf8a2e724f6f492869ee1cd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c7399fc10271ce5cd3ec1bdd5e84555e50c9199d5a28e06bd061abdd16a972a2`) at **`2026-12-26 07:09:18 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weighted_extremal_metrics_kahler_classes_v1.pdf.tsr` certifies `weighted_extremal_metrics_kahler_classes_v1.pdf` (SHA-256 `4f258994adcc282cae74c95fa6ffabf9840863eb668d942a3852bd99283a5ca7`) at **`2026-12-26 07:09:18 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c7399fc10271ce5cd3ec1bdd5e84555e50c9199d5a28e06bd061abdd16a972a2`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:09 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `weighted_extremal_metrics_kahler_classes_v1.pdf.ots` certifies `weighted_extremal_metrics_kahler_classes_v1.pdf` (SHA-256 `4f258994adcc282cae74c95fa6ffabf9840863eb668d942a3852bd99283a5ca7`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:09 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25649160
- **GitHub:** https://github.com/david44hello/paper_weighted_extremal_metrics_kahler_classes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25649160`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_weighted_extremal_metrics_kahler_classes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_weighted_extremal_metrics_kahler_classes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_weighted_extremal_metrics_kahler_classes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weighted_extremal_metrics_kahler_classes_v1.pdf` and `weighted_extremal_metrics_kahler_classes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
