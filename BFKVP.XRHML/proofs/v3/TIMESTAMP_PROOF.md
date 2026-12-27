# Cryptographic Timestamp Proof — paper_even_log_concave_quadratic_variance (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_even_log_concave_quadratic_variance (v3)`
- **Proof Package Generated:** `2026-12-27 21:00:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f3fd7064ec5c77bca526e43e19b247c76dd592284d834b608846c4ca10178d65`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 21:00:32 UTC** (signed by DigiCert, serial `0xC60BB7BE1743871701D9FE788A29B20F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 21:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `even_log_concave_quadratic_variance_v3.pdf` | 454,089 | `e8ed80be55032dea5c21956ee0dd9f4256b09624cd11161af5d1b66629b649b6` |
| `even_log_concave_quadratic_variance_v3.tex` | 60,561 | `64ae1ceb8461fa6488ca5cafa920434a7f7b417f607beb907d631817df857cc6` |
| `even_log_concave_quadratic_variance_v3_source.zip` | 22,340 | `9bea55d4219de6eba567278227b338ba37032c36462bdda9c7285aca110600d5` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f3fd7064ec5c77bca526e43e19b247c76dd592284d834b608846c4ca10178d65`) at **`2026-12-27 21:00:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `even_log_concave_quadratic_variance_v3.pdf.tsr` certifies `even_log_concave_quadratic_variance_v3.pdf` (SHA-256 `e8ed80be55032dea5c21956ee0dd9f4256b09624cd11161af5d1b66629b649b6`) at **`2026-12-27 21:00:32 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f3fd7064ec5c77bca526e43e19b247c76dd592284d834b608846c4ca10178d65`) — **Pending Bitcoin confirmation — submitted 2026-12-27 21:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `even_log_concave_quadratic_variance_v3.pdf.ots` certifies `even_log_concave_quadratic_variance_v3.pdf` (SHA-256 `e8ed80be55032dea5c21956ee0dd9f4256b09624cd11161af5d1b66629b649b6`) — **Pending Bitcoin confirmation — submitted 2026-12-27 21:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25697686
- **GitHub:** https://github.com/david44hello/paper_even_log_concave_quadratic_variance/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25697686`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_even_log_concave_quadratic_variance/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_even_log_concave_quadratic_variance`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_even_log_concave_quadratic_variance (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `even_log_concave_quadratic_variance_v3.pdf` and `even_log_concave_quadratic_variance_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
