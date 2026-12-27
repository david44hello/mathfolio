# Cryptographic Timestamp Proof — paper_exceptional-collections-e6-adjoint-grassmannian (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_exceptional-collections-e6-adjoint-grassmannian (v2)`
- **Proof Package Generated:** `2026-12-27 09:35:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c7f97e8622adc72fefac092dd70c0b905d1d721a7e19db3092a5a5d35a442d8a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 09:35:25 UTC** (signed by DigiCert, serial `0xD15B1460F9D38CB85DF15D50DB89A4A4`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 09:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `exceptional_collections_e6_adjoint_grassmannian_v2.pdf` | 729,824 | `db407240150a232bd5bb1330209f864790e31ebb7a36700a952b04317ac74fa1` |
| `exceptional_collections_e6_adjoint_grassmannian_v2.tex` | 160,709 | `d8c79df2508186cd4b3038bbb4af6432ebefefb3d7e2251b0051058b514200b0` |
| `exceptional_collections_e6_adjoint_grassmannian_v2_source.zip` | 38,266 | `5ff23d8d539f5964fe5e75eb18be0fdf1296ed846dccccab8bac8f9616da74f6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c7f97e8622adc72fefac092dd70c0b905d1d721a7e19db3092a5a5d35a442d8a`) at **`2026-12-27 09:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `exceptional_collections_e6_adjoint_grassmannian_v2.pdf.tsr` certifies `exceptional_collections_e6_adjoint_grassmannian_v2.pdf` (SHA-256 `db407240150a232bd5bb1330209f864790e31ebb7a36700a952b04317ac74fa1`) at **`2026-12-27 09:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c7f97e8622adc72fefac092dd70c0b905d1d721a7e19db3092a5a5d35a442d8a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `exceptional_collections_e6_adjoint_grassmannian_v2.pdf.ots` certifies `exceptional_collections_e6_adjoint_grassmannian_v2.pdf` (SHA-256 `db407240150a232bd5bb1330209f864790e31ebb7a36700a952b04317ac74fa1`) — **Pending Bitcoin confirmation — submitted 2026-12-27 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25680587
- **GitHub:** https://github.com/david44hello/paper_exceptional-collections-e6-adjoint-grassmannian/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25680587`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_exceptional-collections-e6-adjoint-grassmannian/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_exceptional-collections-e6-adjoint-grassmannian`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_exceptional-collections-e6-adjoint-grassmannian (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `exceptional_collections_e6_adjoint_grassmannian_v2.pdf` and `exceptional_collections_e6_adjoint_grassmannian_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
