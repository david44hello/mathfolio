# Cryptographic Timestamp Proof — paper_schur-van-der-waerden-upper-bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_schur-van-der-waerden-upper-bounds (v1)`
- **Proof Package Generated:** `2026-12-30 16:40:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `69e4e345d0ef8a7b7f6df3fae0bc17542817a234d20b63ad28c5de4f5ae35023`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 16:40:07 UTC** (signed by DigiCert, serial `0xA70C1FE201E9786C591819F1C3A844F7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 16:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `schur_van_der_waerden_upper_bounds_v1.pdf` | 399,185 | `469a11d475d22b4809ebc56a9d3000a035554a95dc638994869dd10bbedc20c0` |
| `schur_van_der_waerden_upper_bounds_v1.tex` | 25,543 | `2ab706786e72ab1e48ce6825f906a15aaf9116ad2a7134f39e7300d955bdecbf` |
| `schur_van_der_waerden_upper_bounds_v1_source.zip` | 10,401 | `ef5a5cbd1fc4dfae2256bccc38924cf840af1526ac0f94c16a174c7a9ca762cc` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `69e4e345d0ef8a7b7f6df3fae0bc17542817a234d20b63ad28c5de4f5ae35023`) at **`2026-12-30 16:40:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `schur_van_der_waerden_upper_bounds_v1.pdf.tsr` certifies `schur_van_der_waerden_upper_bounds_v1.pdf` (SHA-256 `469a11d475d22b4809ebc56a9d3000a035554a95dc638994869dd10bbedc20c0`) at **`2026-12-30 16:40:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `69e4e345d0ef8a7b7f6df3fae0bc17542817a234d20b63ad28c5de4f5ae35023`) — **Pending Bitcoin confirmation — submitted 2026-12-30 16:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `schur_van_der_waerden_upper_bounds_v1.pdf.ots` certifies `schur_van_der_waerden_upper_bounds_v1.pdf` (SHA-256 `469a11d475d22b4809ebc56a9d3000a035554a95dc638994869dd10bbedc20c0`) — **Pending Bitcoin confirmation — submitted 2026-12-30 16:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25799444
- **GitHub:** https://github.com/david44hello/paper_schur-van-der-waerden-upper-bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25799444`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_schur-van-der-waerden-upper-bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_schur-van-der-waerden-upper-bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_schur-van-der-waerden-upper-bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `schur_van_der_waerden_upper_bounds_v1.pdf` and `schur_van_der_waerden_upper_bounds_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
