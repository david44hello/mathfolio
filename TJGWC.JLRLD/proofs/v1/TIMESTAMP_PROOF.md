# Cryptographic Timestamp Proof — paper_ultrathin_charged_wires (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ultrathin_charged_wires (v1)`
- **Proof Package Generated:** `2026-12-26 08:20:58 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `eaedecc6479595684b2de7bb3635b36cf35111dc415c6377d73438205d1d7a42`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 08:20:52 UTC** (signed by DigiCert, serial `0xB54914BFE4B2536DDE286615DE13D599`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 08:20 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ultrathin_charged_wires_v1.pdf` | 978,340 | `69bca0a4aed53b27b57b0aca63dfafb012ac7010ab3d9480b8b1c240c2227a9a` |
| `ultrathin_charged_wires_v1.tex` | 184,066 | `7524f5fce45785b50d25275aed308bbc2acb22cf095fd5c014a8f8b293dbdb46` |
| `ultrathin_charged_wires_v1_source.zip` | 196,117 | `8561c950f8b0722812e148ab253091495ecb06b61bb2d849efa5af78dce37838` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `eaedecc6479595684b2de7bb3635b36cf35111dc415c6377d73438205d1d7a42`) at **`2026-12-26 08:20:52 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ultrathin_charged_wires_v1.pdf.tsr` certifies `ultrathin_charged_wires_v1.pdf` (SHA-256 `69bca0a4aed53b27b57b0aca63dfafb012ac7010ab3d9480b8b1c240c2227a9a`) at **`2026-12-26 08:20:52 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `eaedecc6479595684b2de7bb3635b36cf35111dc415c6377d73438205d1d7a42`) — **Pending Bitcoin confirmation — submitted 2026-12-26 08:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ultrathin_charged_wires_v1.pdf.ots` certifies `ultrathin_charged_wires_v1.pdf` (SHA-256 `69bca0a4aed53b27b57b0aca63dfafb012ac7010ab3d9480b8b1c240c2227a9a`) — **Pending Bitcoin confirmation — submitted 2026-12-26 08:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25650711
- **GitHub:** https://github.com/david44hello/paper_ultrathin_charged_wires/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25650711`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_ultrathin_charged_wires/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_ultrathin_charged_wires`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_ultrathin_charged_wires (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ultrathin_charged_wires_v1.pdf` and `ultrathin_charged_wires_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
