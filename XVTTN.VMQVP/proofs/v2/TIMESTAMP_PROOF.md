# Cryptographic Timestamp Proof — paper_critical_heat_changing_shapes (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_critical_heat_changing_shapes (v2)`
- **Proof Package Generated:** `2026-12-29 21:55:08 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `904789d807a16b982ba0e01ea53a34c25ccf85a4a17e24b6149376fd627cf650`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 21:55:07 UTC** (signed by DigiCert, serial `0x498FFEA60B7A147D3F506A9D78246F35`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 21:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `critical_heat_changing_shapes_v2.pdf` | 455,269 | `47b0530159a1b43af1337d6bb0f3f44e0e5a5aecb5bcb7fab297ef0e0e238d7f` |
| `critical_heat_changing_shapes_v2.tex` | 53,786 | `050c676027ab24853ab4de852bcd8637055d51a33f7c673ea6d00739b2b79116` |
| `critical_heat_changing_shapes_v2_source.zip` | 19,986 | `1ede5b46f8fd9b4efb6d286aafdbf32ada7bacddf1ef981f55a4f861465877d5` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `904789d807a16b982ba0e01ea53a34c25ccf85a4a17e24b6149376fd627cf650`) at **`2026-12-29 21:55:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `critical_heat_changing_shapes_v2.pdf.tsr` certifies `critical_heat_changing_shapes_v2.pdf` (SHA-256 `47b0530159a1b43af1337d6bb0f3f44e0e5a5aecb5bcb7fab297ef0e0e238d7f`) at **`2026-12-29 21:55:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `904789d807a16b982ba0e01ea53a34c25ccf85a4a17e24b6149376fd627cf650`) — **Pending Bitcoin confirmation — submitted 2026-12-29 21:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `critical_heat_changing_shapes_v2.pdf.ots` certifies `critical_heat_changing_shapes_v2.pdf` (SHA-256 `47b0530159a1b43af1337d6bb0f3f44e0e5a5aecb5bcb7fab297ef0e0e238d7f`) — **Pending Bitcoin confirmation — submitted 2026-12-29 21:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25770141
- **GitHub:** https://github.com/david44hello/paper_critical_heat_changing_shapes/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25770141`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_critical_heat_changing_shapes/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_critical_heat_changing_shapes`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `critical_heat_changing_shapes_v2.pdf` and `critical_heat_changing_shapes_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
