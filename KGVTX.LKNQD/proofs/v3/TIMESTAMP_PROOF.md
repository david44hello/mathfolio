# Cryptographic Timestamp Proof — paper_common_exceptional_set_subsequential_limits (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_common_exceptional_set_subsequential_limits (v3)`
- **Proof Package Generated:** `2027-01-02 09:25:17 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9cc11585e69bcc81acde94961aeb9b55c56f79f46a3c1971a23bfeea96b4fa49`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 09:25:11 UTC** (signed by DigiCert, serial `0xDF114990EDA863263CBBE3AFFC43E592`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 09:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `common_exceptional_set_subsequential_limits_v3.pdf` | 766,841 | `c56a082cfc750b83c6fe0436cd8b4a4bb66d7aefb25d8948e21dad29fb344350` |
| `common_exceptional_set_subsequential_limits_v3.tex` | 206,145 | `8cd89a345a54590e60f683a7ca90b185230b75d496b463dcbb68bfd90bccc777` |
| `common_exceptional_set_subsequential_limits_v3_source.zip` | 62,520 | `1e5a4b1a7cad534a70a6cfd7ef486b93a07ea2c97b9c52610dc518a7b7255c59` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9cc11585e69bcc81acde94961aeb9b55c56f79f46a3c1971a23bfeea96b4fa49`) at **`2027-01-02 09:25:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `common_exceptional_set_subsequential_limits_v3.pdf.tsr` certifies `common_exceptional_set_subsequential_limits_v3.pdf` (SHA-256 `c56a082cfc750b83c6fe0436cd8b4a4bb66d7aefb25d8948e21dad29fb344350`) at **`2027-01-02 09:25:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9cc11585e69bcc81acde94961aeb9b55c56f79f46a3c1971a23bfeea96b4fa49`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `common_exceptional_set_subsequential_limits_v3.pdf.ots` certifies `common_exceptional_set_subsequential_limits_v3.pdf` (SHA-256 `c56a082cfc750b83c6fe0436cd8b4a4bb66d7aefb25d8948e21dad29fb344350`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25893591
- **GitHub:** https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25893591`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_common_exceptional_set_subsequential_limits`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_common_exceptional_set_subsequential_limits (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `common_exceptional_set_subsequential_limits_v3.pdf` and `common_exceptional_set_subsequential_limits_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
