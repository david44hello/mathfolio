# Cryptographic Timestamp Proof — paper_riesz_means_below_order_one (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_riesz_means_below_order_one (v3)`
- **Proof Package Generated:** `2026-12-28 00:26:24 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d4d10864390e0804cdf956ab32395f37ddb61d84c3ca501a9ad8b8ec4d36706c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 00:26:18 UTC** (signed by DigiCert, serial `0xD5A03027C9800FF5598FA8C0465DF74F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 00:26 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `riesz_means_below_order_one_v3.pdf` | 595,101 | `51bb70abd4645347d1017f39e9905bafb1949944cacc15c41f1938f3d3f962c0` |
| `riesz_means_below_order_one_v3.tex` | 120,977 | `663ee62c428b6c77ff2261f27ff4918fb9f2b915436cdadae7769209624a5f62` |
| `riesz_means_below_order_one_v3_source.zip` | 43,061 | `540f477e80dd8257e52bf1262b82c51b61d4a67d8bcbd0f34c8db0c7989eabd2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d4d10864390e0804cdf956ab32395f37ddb61d84c3ca501a9ad8b8ec4d36706c`) at **`2026-12-28 00:26:18 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `riesz_means_below_order_one_v3.pdf.tsr` certifies `riesz_means_below_order_one_v3.pdf` (SHA-256 `51bb70abd4645347d1017f39e9905bafb1949944cacc15c41f1938f3d3f962c0`) at **`2026-12-28 00:26:18 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d4d10864390e0804cdf956ab32395f37ddb61d84c3ca501a9ad8b8ec4d36706c`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `riesz_means_below_order_one_v3.pdf.ots` certifies `riesz_means_below_order_one_v3.pdf` (SHA-256 `51bb70abd4645347d1017f39e9905bafb1949944cacc15c41f1938f3d3f962c0`) — **Pending Bitcoin confirmation — submitted 2026-12-28 00:26 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25701028
- **GitHub:** https://github.com/david44hello/paper_riesz_means_below_order_one/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25701028`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_riesz_means_below_order_one/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_riesz_means_below_order_one`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_riesz_means_below_order_one (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `riesz_means_below_order_one_v3.pdf` and `riesz_means_below_order_one_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
