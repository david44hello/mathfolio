# Cryptographic Timestamp Proof — paper_smooth_conjugacy_contact_anosov_flows (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_smooth_conjugacy_contact_anosov_flows (v1)`
- **Proof Package Generated:** `2026-12-26 03:35:50 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `20f57f411e6dc111c1114d37dcd4f942225e93e6857ca64c8a9e8782a5556872`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 03:35:44 UTC** (signed by DigiCert, serial `0xAFF007B4D237479B0BF85F4ECBE64CCF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981635 at 2026-12-26 03:55:38 UTC** (block hash `000000000000000000002e0205b7180c474983faf072774c617ca054f1e02bfb`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `smooth_conjugacy_contact_anosov_flows_v1.pdf` | 414,281 | `a8f8e775575846d710b6216a843bcb285102ccccbc5a4f2503c7be458a8e5668` |
| `smooth_conjugacy_contact_anosov_flows_v1.tex` | 57,108 | `8e21e0c35741318b8cedeae3d98bd966c9472e9cc85dbbaa951e039a7b56358d` |
| `smooth_conjugacy_contact_anosov_flows_v1_source.zip` | 21,442 | `e7ced47ee5d5c45673241d26401ac29e06814b1b8b1713a319c77459cf98f87a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `20f57f411e6dc111c1114d37dcd4f942225e93e6857ca64c8a9e8782a5556872`) at **`2026-12-26 03:35:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `smooth_conjugacy_contact_anosov_flows_v1.pdf.tsr` certifies `smooth_conjugacy_contact_anosov_flows_v1.pdf` (SHA-256 `a8f8e775575846d710b6216a843bcb285102ccccbc5a4f2503c7be458a8e5668`) at **`2026-12-26 03:35:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `20f57f411e6dc111c1114d37dcd4f942225e93e6857ca64c8a9e8782a5556872`) — **Confirmed in Bitcoin block #981635 at `2026-12-26 03:55:38 UTC`** (block `000000000000000000002e0205b7180c474983faf072774c617ca054f1e02bfb`).
- **OpenTimestamps (`.ots`):** `smooth_conjugacy_contact_anosov_flows_v1.pdf.ots` certifies `smooth_conjugacy_contact_anosov_flows_v1.pdf` (SHA-256 `a8f8e775575846d710b6216a843bcb285102ccccbc5a4f2503c7be458a8e5668`) — **Confirmed in Bitcoin block #981635 at `2026-12-26 03:55:38 UTC`** (block `000000000000000000002e0205b7180c474983faf072774c617ca054f1e02bfb`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25645756
- **GitHub:** https://github.com/david44hello/paper_smooth_conjugacy_contact_anosov_flows/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25645756`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_smooth_conjugacy_contact_anosov_flows/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_smooth_conjugacy_contact_anosov_flows`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_smooth_conjugacy_contact_anosov_flows (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `smooth_conjugacy_contact_anosov_flows_v1.pdf` and `smooth_conjugacy_contact_anosov_flows_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
