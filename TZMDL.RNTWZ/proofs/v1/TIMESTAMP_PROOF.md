# Cryptographic Timestamp Proof — paper_semistable_bundles_typical_surfaces (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_semistable_bundles_typical_surfaces (v1)`
- **Proof Package Generated:** `2027-01-01 20:45:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cf79212c6ddaf58c1415ed5bfa7fcf82fd6e93a23d70c60d4093a6bb75e5d37d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 20:45:07 UTC** (signed by DigiCert, serial `0xC9120921B7567E51AC51F34F767E2DAE`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 20:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `semistable_bundles_typical_surfaces_v1.pdf` | 475,554 | `1511edff714f6c78f824c27a12a91317057c021af79ad191b53ccad53a9c8aa6` |
| `semistable_bundles_typical_surfaces_v1.tex` | 51,332 | `769d28525658f4a5502a66d3e826072a35f399353af46ef8b3aa2198086ae86c` |
| `semistable_bundles_typical_surfaces_v1_source.zip` | 17,886 | `be5c4cbdc02f7ee0184abf77fd57b93d86be541b1875168bdf95a0c1da5ff7aa` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cf79212c6ddaf58c1415ed5bfa7fcf82fd6e93a23d70c60d4093a6bb75e5d37d`) at **`2027-01-01 20:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `semistable_bundles_typical_surfaces_v1.pdf.tsr` certifies `semistable_bundles_typical_surfaces_v1.pdf` (SHA-256 `1511edff714f6c78f824c27a12a91317057c021af79ad191b53ccad53a9c8aa6`) at **`2027-01-01 20:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cf79212c6ddaf58c1415ed5bfa7fcf82fd6e93a23d70c60d4093a6bb75e5d37d`) — **Pending Bitcoin confirmation — submitted 2027-01-01 20:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `semistable_bundles_typical_surfaces_v1.pdf.ots` certifies `semistable_bundles_typical_surfaces_v1.pdf` (SHA-256 `1511edff714f6c78f824c27a12a91317057c021af79ad191b53ccad53a9c8aa6`) — **Pending Bitcoin confirmation — submitted 2027-01-01 20:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25875425
- **GitHub:** https://github.com/david44hello/paper_semistable_bundles_typical_surfaces/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25875425`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_semistable_bundles_typical_surfaces/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_semistable_bundles_typical_surfaces`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_semistable_bundles_typical_surfaces (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `semistable_bundles_typical_surfaces_v1.pdf` and `semistable_bundles_typical_surfaces_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
