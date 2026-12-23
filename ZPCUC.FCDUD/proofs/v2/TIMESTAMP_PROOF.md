# Cryptographic Timestamp Proof — paper_metabelian-neukirch-uchida-global-function-fields (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_metabelian-neukirch-uchida-global-function-fields (v2)`
- **Proof Package Generated:** `2026-12-23 15:30:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0544e2f80aec005a7dbecbf2e416a6d4cae06d3ac0859c2cf4b0f0f4aae6de45`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 15:30:29 UTC** (signed by DigiCert, serial `0x5E105A5F23712879E8ECC6569C99F537`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 15:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `metabelian_neukirch_uchida_global_function_fields_v2_frozen.pdf` | 670,054 | `487027e759e9df9b6b125ea88dab81d7203d9994216eced98df8864762fc45aa` |
| `metabelian_neukirch_uchida_global_function_fields_v2_source.zip` | 33,675 | `a21e4d9e4e0ce91bb1fe14aaaaab8ebbc506a12018590dbe567473350b3d8cbf` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0544e2f80aec005a7dbecbf2e416a6d4cae06d3ac0859c2cf4b0f0f4aae6de45`) at **`2026-12-23 15:30:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `metabelian_neukirch_uchida_global_function_fields_v2_frozen.pdf.tsr` certifies `metabelian_neukirch_uchida_global_function_fields_v2_frozen.pdf` (SHA-256 `487027e759e9df9b6b125ea88dab81d7203d9994216eced98df8864762fc45aa`) at **`2026-12-23 15:30:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0544e2f80aec005a7dbecbf2e416a6d4cae06d3ac0859c2cf4b0f0f4aae6de45`) — **Pending Bitcoin confirmation — submitted 2026-12-23 15:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `metabelian_neukirch_uchida_global_function_fields_v2_frozen.pdf.ots` certifies `metabelian_neukirch_uchida_global_function_fields_v2_frozen.pdf` (SHA-256 `487027e759e9df9b6b125ea88dab81d7203d9994216eced98df8864762fc45aa`) — **Pending Bitcoin confirmation — submitted 2026-12-23 15:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25570593
- **GitHub:** https://github.com/david44hello/paper_metabelian-neukirch-uchida-global-function-fields/tree/v2
- **Wayback Machine** (`https://zenodo.org/records/25570593`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_metabelian-neukirch-uchida-global-function-fields/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_metabelian-neukirch-uchida-global-function-fields`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_metabelian-neukirch-uchida-global-function-fields (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `metabelian_neukirch_uchida_global_function_fields_v2_frozen.pdf` and `metabelian_neukirch_uchida_global_function_fields_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
