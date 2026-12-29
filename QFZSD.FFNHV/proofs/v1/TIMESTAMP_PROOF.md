# Cryptographic Timestamp Proof — paper_lagrange_neck_horseshoes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_lagrange_neck_horseshoes (v1)`
- **Proof Package Generated:** `2026-12-29 06:35:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `51fee6d39d331d481416913fdb9c2a7a5b3cdf408e5f7851cef5cd7f5b574959`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 06:35:22 UTC** (signed by DigiCert, serial `0x5BD013D0BF0A7771D92F87C0048E6F38`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 06:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `lagrange_neck_horseshoes_v1.pdf` | 374,043 | `8f143294ecf60b2e8bff9c519c3602d495847c50f2ae64b1cef2b12e1a0d60a7` |
| `lagrange_neck_horseshoes_v1.tex` | 34,648 | `4c1c1978104481f0d395de1f4674531f058b57c22c9d9d5dd63e3810f1788f79` |
| `lagrange_neck_horseshoes_v1_source.zip` | 12,605 | `6247c0bd5b3226bd3f186ae41c70255036abd5cf68a755f001700b40ffa7e7ed` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `51fee6d39d331d481416913fdb9c2a7a5b3cdf408e5f7851cef5cd7f5b574959`) at **`2026-12-29 06:35:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `lagrange_neck_horseshoes_v1.pdf.tsr` certifies `lagrange_neck_horseshoes_v1.pdf` (SHA-256 `8f143294ecf60b2e8bff9c519c3602d495847c50f2ae64b1cef2b12e1a0d60a7`) at **`2026-12-29 06:35:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `51fee6d39d331d481416913fdb9c2a7a5b3cdf408e5f7851cef5cd7f5b574959`) — **Pending Bitcoin confirmation — submitted 2026-12-29 06:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `lagrange_neck_horseshoes_v1.pdf.ots` certifies `lagrange_neck_horseshoes_v1.pdf` (SHA-256 `8f143294ecf60b2e8bff9c519c3602d495847c50f2ae64b1cef2b12e1a0d60a7`) — **Pending Bitcoin confirmation — submitted 2026-12-29 06:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25741558
- **GitHub:** https://github.com/david44hello/paper_lagrange_neck_horseshoes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25741558`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_lagrange_neck_horseshoes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_lagrange_neck_horseshoes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_lagrange_neck_horseshoes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `lagrange_neck_horseshoes_v1.pdf` and `lagrange_neck_horseshoes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
