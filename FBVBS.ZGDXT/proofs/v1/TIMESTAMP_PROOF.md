# Cryptographic Timestamp Proof — paper_lubrication_shape_independent_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_lubrication_shape_independent_laws (v1)`
- **Proof Package Generated:** `2026-12-29 10:06:19 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a768933a3624618dc6c16408c0e758e97899f2016938766dd63bf71ff63eaaea`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 10:06:13 UTC** (signed by DigiCert, serial `0x91642575444B0DEDB113AFF712CC0641`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 10:06 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `lubrication_shape_independent_laws_v1.pdf` | 1,039,365 | `932949c252f2a43a0d91bed1dbac434ba00e6167f4ddfcd7a7934a7aa41ea9b7` |
| `lubrication_shape_independent_laws_v1.tex` | 173,602 | `379497b7d7c8adfa9184450bbb7eaf1f3453519f4caf90e81516c33c6027d7a0` |
| `lubrication_shape_independent_laws_v1_source.zip` | 243,934 | `334493ae813abf8316ea951aa5420beaa572967bf435d0c48c71e2075464c4ef` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a768933a3624618dc6c16408c0e758e97899f2016938766dd63bf71ff63eaaea`) at **`2026-12-29 10:06:13 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `lubrication_shape_independent_laws_v1.pdf.tsr` certifies `lubrication_shape_independent_laws_v1.pdf` (SHA-256 `932949c252f2a43a0d91bed1dbac434ba00e6167f4ddfcd7a7934a7aa41ea9b7`) at **`2026-12-29 10:06:13 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a768933a3624618dc6c16408c0e758e97899f2016938766dd63bf71ff63eaaea`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `lubrication_shape_independent_laws_v1.pdf.ots` certifies `lubrication_shape_independent_laws_v1.pdf` (SHA-256 `932949c252f2a43a0d91bed1dbac434ba00e6167f4ddfcd7a7934a7aa41ea9b7`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25747842
- **GitHub:** https://github.com/david44hello/paper_lubrication_shape_independent_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25747842`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_lubrication_shape_independent_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_lubrication_shape_independent_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_lubrication_shape_independent_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `lubrication_shape_independent_laws_v1.pdf` and `lubrication_shape_independent_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
