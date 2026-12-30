# Cryptographic Timestamp Proof — paper_d4_dense_sections_parallel_lines (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_d4_dense_sections_parallel_lines (v2)`
- **Proof Package Generated:** `2026-12-30 09:15:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b633c22d2b64e83c6b78458d9284fa55fecc98077d0254bd61dfeb7bf381fee7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 09:15:08 UTC** (signed by DigiCert, serial `0xE7B25875B10580CE78FB7353D1A4AE51`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 09:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `d4_dense_sections_parallel_lines_v2.pdf` | 2,452,893 | `ea36d69edb6544fb421e70c0b2ce280cba5c6196edf353b5263896716ae99f3b` |
| `d4_dense_sections_parallel_lines_v2.tex` | 1,226,391 | `912b6125f0ae409344a6d13f26d1a6196cd0e070848c9ab4c6b4754b5955a1c5` |
| `d4_dense_sections_parallel_lines_v2_source.zip` | 400,544 | `772ba7f085efca1ac2e79f23b5936b35eab11f0293ee2aefc547abe040ca52de` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b633c22d2b64e83c6b78458d9284fa55fecc98077d0254bd61dfeb7bf381fee7`) at **`2026-12-30 09:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `d4_dense_sections_parallel_lines_v2.pdf.tsr` certifies `d4_dense_sections_parallel_lines_v2.pdf` (SHA-256 `ea36d69edb6544fb421e70c0b2ce280cba5c6196edf353b5263896716ae99f3b`) at **`2026-12-30 09:15:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b633c22d2b64e83c6b78458d9284fa55fecc98077d0254bd61dfeb7bf381fee7`) — **Pending Bitcoin confirmation — submitted 2026-12-30 09:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `d4_dense_sections_parallel_lines_v2.pdf.ots` certifies `d4_dense_sections_parallel_lines_v2.pdf` (SHA-256 `ea36d69edb6544fb421e70c0b2ce280cba5c6196edf353b5263896716ae99f3b`) — **Pending Bitcoin confirmation — submitted 2026-12-30 09:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25780894
- **GitHub:** https://github.com/david44hello/paper_d4_dense_sections_parallel_lines/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25780894`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_d4_dense_sections_parallel_lines/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_d4_dense_sections_parallel_lines`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_d4_dense_sections_parallel_lines (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `d4_dense_sections_parallel_lines_v2.pdf` and `d4_dense_sections_parallel_lines_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
