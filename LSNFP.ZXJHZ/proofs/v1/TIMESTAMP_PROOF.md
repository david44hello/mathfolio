# Cryptographic Timestamp Proof — paper_list_edge_colouring_colour_supports (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_list_edge_colouring_colour_supports (v1)`
- **Proof Package Generated:** `2026-12-31 04:35:21 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `527ea158878e94c284e1807c5d56bd942501a565eb7ab3682a5612f23bb2e1f8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:35:15 UTC** (signed by DigiCert, serial `0x5CD90F13D3C3D7489CCED5924E30FCB6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `list_edge_colouring_colour_supports_v1.pdf` | 922,538 | `7180fdbbaf06c4703ba171871f001c251ca22e92a190ba227a215ad0f3111eac` |
| `list_edge_colouring_colour_supports_v1.tex` | 410,973 | `5b519b655c56531853bbbd2402ba9d843f86688140b2b74ca6a56d6c958addda` |
| `list_edge_colouring_colour_supports_v1_source.zip` | 133,288 | `4b51024d66e059084799407f04f403cf4d04449d54435ba27e9a2a7d54a76526` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `527ea158878e94c284e1807c5d56bd942501a565eb7ab3682a5612f23bb2e1f8`) at **`2026-12-31 04:35:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `list_edge_colouring_colour_supports_v1.pdf.tsr` certifies `list_edge_colouring_colour_supports_v1.pdf` (SHA-256 `7180fdbbaf06c4703ba171871f001c251ca22e92a190ba227a215ad0f3111eac`) at **`2026-12-31 04:35:15 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `527ea158878e94c284e1807c5d56bd942501a565eb7ab3682a5612f23bb2e1f8`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `list_edge_colouring_colour_supports_v1.pdf.ots` certifies `list_edge_colouring_colour_supports_v1.pdf` (SHA-256 `7180fdbbaf06c4703ba171871f001c251ca22e92a190ba227a215ad0f3111eac`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821335
- **GitHub:** https://github.com/david44hello/paper_list_edge_colouring_colour_supports/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821335`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_list_edge_colouring_colour_supports/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_list_edge_colouring_colour_supports`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_list_edge_colouring_colour_supports (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `list_edge_colouring_colour_supports_v1.pdf` and `list_edge_colouring_colour_supports_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
