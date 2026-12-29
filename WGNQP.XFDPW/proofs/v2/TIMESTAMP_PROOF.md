# Cryptographic Timestamp Proof — paper_hadwiger_illumination_facet_directions (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_facet_directions (v2)`
- **Proof Package Generated:** `2026-12-29 00:58:36 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b1331b9885e075994017477a097d1d045be4cf0e82b94c1ab381ffee2cb46391`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 00:58:30 UTC** (signed by DigiCert, serial `0x6D781CC783AF01839FACEBB757E55ABB`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 00:58 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_facet_directions_v2.pdf` | 892,827 | `4a57013191024a2d084d6faef2a88b511af87309f3646cdb8de31bb98c3eb22b` |
| `hadwiger_illumination_facet_directions_v2.tex` | 290,556 | `e0234e8c68053ba72087b5ee297d0f923515d3d830f6b36230a77c33e4467545` |
| `hadwiger_illumination_facet_directions_v2_source.zip` | 99,088 | `2b3b7b72643672f7e68a2973abddcb351ddce57dff536d51e4929e85d43a1d1e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b1331b9885e075994017477a097d1d045be4cf0e82b94c1ab381ffee2cb46391`) at **`2026-12-29 00:58:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_facet_directions_v2.pdf.tsr` certifies `hadwiger_illumination_facet_directions_v2.pdf` (SHA-256 `4a57013191024a2d084d6faef2a88b511af87309f3646cdb8de31bb98c3eb22b`) at **`2026-12-29 00:58:30 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b1331b9885e075994017477a097d1d045be4cf0e82b94c1ab381ffee2cb46391`) — **Pending Bitcoin confirmation — submitted 2026-12-29 00:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_facet_directions_v2.pdf.ots` certifies `hadwiger_illumination_facet_directions_v2.pdf` (SHA-256 `4a57013191024a2d084d6faef2a88b511af87309f3646cdb8de31bb98c3eb22b`) — **Pending Bitcoin confirmation — submitted 2026-12-29 00:58 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25733973
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_facet_directions/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25733973`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_facet_directions/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_facet_directions`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_facet_directions (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_facet_directions_v2.pdf` and `hadwiger_illumination_facet_directions_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
