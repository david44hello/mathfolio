# Cryptographic Timestamp Proof — paper_even_log_concave_quadratic_variance (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_even_log_concave_quadratic_variance (v2)`
- **Proof Package Generated:** `2026-12-27 06:29:41 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `801fde8d4a5478c71e1e042329cad34ed10c99c00a28393bcbcad978c6286ac7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 06:29:35 UTC** (signed by DigiCert, serial `0x84BF48015C488CD3AE5E0745B7BE1658`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 06:29 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `even_log_concave_quadratic_variance_v2.pdf` | 453,827 | `30872bf3417d4a5881f64c800186318dbf37b79b17048cf55768e591efa3c64f` |
| `even_log_concave_quadratic_variance_v2.tex` | 60,154 | `a18abe9e8cd44eaec9665563e712e37fd938ab871d35cba6f2557ae07bf93a79` |
| `even_log_concave_quadratic_variance_v2_source.zip` | 22,248 | `2e12c1f0c163982585420d81e3b87c7646ff141cb23ff60145374ffc4a545686` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `801fde8d4a5478c71e1e042329cad34ed10c99c00a28393bcbcad978c6286ac7`) at **`2026-12-27 06:29:35 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `even_log_concave_quadratic_variance_v2.pdf.tsr` certifies `even_log_concave_quadratic_variance_v2.pdf` (SHA-256 `30872bf3417d4a5881f64c800186318dbf37b79b17048cf55768e591efa3c64f`) at **`2026-12-27 06:29:35 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `801fde8d4a5478c71e1e042329cad34ed10c99c00a28393bcbcad978c6286ac7`) — **Pending Bitcoin confirmation — submitted 2026-12-27 06:29 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `even_log_concave_quadratic_variance_v2.pdf.ots` certifies `even_log_concave_quadratic_variance_v2.pdf` (SHA-256 `30872bf3417d4a5881f64c800186318dbf37b79b17048cf55768e591efa3c64f`) — **Pending Bitcoin confirmation — submitted 2026-12-27 06:29 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **GitHub:** https://github.com/david44hello/paper_even_log_concave_quadratic_variance/releases/tag/v2
- **Wayback Machine** (`https://github.com/david44hello/paper_even_log_concave_quadratic_variance/releases/tag/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_even_log_concave_quadratic_variance`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_even_log_concave_quadratic_variance (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `even_log_concave_quadratic_variance_v2.pdf` and `even_log_concave_quadratic_variance_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
