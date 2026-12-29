# Cryptographic Timestamp Proof — paper_singleton_sections_codimension_two (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_singleton_sections_codimension_two (v3)`
- **Proof Package Generated:** `2026-12-29 10:32:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `29d0066040182b79411b6ac8e2e28a9e410cdb0d76389aee5cde304155914b56`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 10:32:29 UTC** (signed by DigiCert, serial `0x212CF9DB3D292B14B27173C8429B2B89`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 10:32 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `singleton_sections_codimension_two_v3.pdf` | 1,433,258 | `f17ea0c2fc86049c48ae28bed659f834a008b4bba6a5780ef1817242bb674202` |
| `singleton_sections_codimension_two_v3.tex` | 595,464 | `624623b8d5fde399b56189a693ff0214f64415daba418ddc063f69bebffeec9a` |
| `singleton_sections_codimension_two_v3_source.zip` | 207,856 | `9ed5d1b0b8a0518e021dcba9b86d0eba6f0313c9ef7b883b0fd619423b9db0d7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `29d0066040182b79411b6ac8e2e28a9e410cdb0d76389aee5cde304155914b56`) at **`2026-12-29 10:32:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `singleton_sections_codimension_two_v3.pdf.tsr` certifies `singleton_sections_codimension_two_v3.pdf` (SHA-256 `f17ea0c2fc86049c48ae28bed659f834a008b4bba6a5780ef1817242bb674202`) at **`2026-12-29 10:32:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `29d0066040182b79411b6ac8e2e28a9e410cdb0d76389aee5cde304155914b56`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:32 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `singleton_sections_codimension_two_v3.pdf.ots` certifies `singleton_sections_codimension_two_v3.pdf` (SHA-256 `f17ea0c2fc86049c48ae28bed659f834a008b4bba6a5780ef1817242bb674202`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:32 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25748863
- **GitHub:** https://github.com/david44hello/paper_singleton_sections_codimension_two/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25748863`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_singleton_sections_codimension_two/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_singleton_sections_codimension_two`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_singleton_sections_codimension_two (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `singleton_sections_codimension_two_v3.pdf` and `singleton_sections_codimension_two_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
