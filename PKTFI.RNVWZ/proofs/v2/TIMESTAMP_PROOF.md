# Cryptographic Timestamp Proof — paper_profinite-rigidity-free-products-fuchsian-groups (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_profinite-rigidity-free-products-fuchsian-groups (v2)`
- **Proof Package Generated:** `2026-12-23 16:01:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6538e57829497b0d71c697a00b232863a65a6c8c89abf4390d3e6be9196c981c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 16:01:37 UTC** (signed by DigiCert, serial `0xD6E9A6B3FBE65CB4AB2F93329DA840D4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 16:01 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `profinite_rigidity_free_products_fuchsian_groups_v2_frozen.pdf` | 543,650 | `871483cf7c24918c0dc3d8806167d8509d9283270e8d919650fafb68877130b2` |
| `profinite_rigidity_free_products_fuchsian_groups_v2_source.zip` | 14,069 | `2551d42780fdb1dcb51057cd88e2d25d3ba53c100814488e24ca1c95f958fc3a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6538e57829497b0d71c697a00b232863a65a6c8c89abf4390d3e6be9196c981c`) at **`2026-12-23 16:01:37 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `profinite_rigidity_free_products_fuchsian_groups_v2_frozen.pdf.tsr` certifies `profinite_rigidity_free_products_fuchsian_groups_v2_frozen.pdf` (SHA-256 `871483cf7c24918c0dc3d8806167d8509d9283270e8d919650fafb68877130b2`) at **`2026-12-23 16:01:37 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6538e57829497b0d71c697a00b232863a65a6c8c89abf4390d3e6be9196c981c`) — **Pending Bitcoin confirmation — submitted 2026-12-23 16:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `profinite_rigidity_free_products_fuchsian_groups_v2_frozen.pdf.ots` certifies `profinite_rigidity_free_products_fuchsian_groups_v2_frozen.pdf` (SHA-256 `871483cf7c24918c0dc3d8806167d8509d9283270e8d919650fafb68877130b2`) — **Pending Bitcoin confirmation — submitted 2026-12-23 16:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25571920
- **GitHub:** https://github.com/david44hello/paper_profinite-rigidity-free-products-fuchsian-groups/tree/v2
- **Wayback Machine** (`https://zenodo.org/records/25571920`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_profinite-rigidity-free-products-fuchsian-groups/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_profinite-rigidity-free-products-fuchsian-groups`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `profinite_rigidity_free_products_fuchsian_groups_v2_frozen.pdf` and `profinite_rigidity_free_products_fuchsian_groups_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
