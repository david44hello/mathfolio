# Cryptographic Timestamp Proof — paper_glen_law_ice_flow_five_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_glen_law_ice_flow_five_laws (v1)`
- **Proof Package Generated:** `2026-12-29 12:06:56 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `22ca7563958c616f0db37e67d0f704eda5dfcada17e7bdbadb52da9834710fea`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 12:06:49 UTC** (signed by DigiCert, serial `0x7322452E56C3572ABEAC83F6DAA71825`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 12:06 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `glen_law_ice_flow_five_laws_v1.pdf` | 884,998 | `8a7cee5f42e491b42f8e98a916ace05fd4f8d8f83b44b061d8a38d50f1e2068e` |
| `glen_law_ice_flow_five_laws_v1.tex` | 190,260 | `694a733d12f48f9030c6e8eb543b9ae57b9ebbe1f11464f06a11dace5b10af9d` |
| `glen_law_ice_flow_five_laws_v1_source.zip` | 165,937 | `67bccef94252fc7d6d299f151e9a234e959ca90e8c64895b9e2967ef69ff4a91` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `22ca7563958c616f0db37e67d0f704eda5dfcada17e7bdbadb52da9834710fea`) at **`2026-12-29 12:06:49 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `glen_law_ice_flow_five_laws_v1.pdf.tsr` certifies `glen_law_ice_flow_five_laws_v1.pdf` (SHA-256 `8a7cee5f42e491b42f8e98a916ace05fd4f8d8f83b44b061d8a38d50f1e2068e`) at **`2026-12-29 12:06:49 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `22ca7563958c616f0db37e67d0f704eda5dfcada17e7bdbadb52da9834710fea`) — **Pending Bitcoin confirmation — submitted 2026-12-29 12:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `glen_law_ice_flow_five_laws_v1.pdf.ots` certifies `glen_law_ice_flow_five_laws_v1.pdf` (SHA-256 `8a7cee5f42e491b42f8e98a916ace05fd4f8d8f83b44b061d8a38d50f1e2068e`) — **Pending Bitcoin confirmation — submitted 2026-12-29 12:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25749360
- **GitHub:** https://github.com/david44hello/paper_glen_law_ice_flow_five_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25749360`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_glen_law_ice_flow_five_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_glen_law_ice_flow_five_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_glen_law_ice_flow_five_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `glen_law_ice_flow_five_laws_v1.pdf` and `glen_law_ice_flow_five_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
