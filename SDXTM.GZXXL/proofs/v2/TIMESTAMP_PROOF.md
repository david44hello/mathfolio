# Cryptographic Timestamp Proof — paper_michael-simon-sobolev-projection-bounds (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_michael-simon-sobolev-projection-bounds (v2)`
- **Proof Package Generated:** `2026-12-27 10:45:32 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `26b0fe40c79069edc638ed9529c3bdc877dcf78adf9445fd8e7bfce84af5c8e2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 10:45:25 UTC** (signed by DigiCert, serial `0xECA59C9E2E7E89069168A3C453BC156F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 10:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `michael-simon-sobolev-projection-bounds_v2.pdf` | 1,193,233 | `681bc0927be84dc6c0560d3772677d24f7ecb59619612842b4ba15a3692c585d` |
| `michael-simon-sobolev-projection-bounds_v2.tex` | 7,857 | `b3cae0d18470918fc3cec75f396eaf349477d908101956d017236b249e7af236` |
| `michael-simon-sobolev-projection-bounds_v2_source.zip` | 157,872 | `9bceab9075c2fae163b967f46798e46cd55adc2b9de2d2744662f3e7942f6f6e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `26b0fe40c79069edc638ed9529c3bdc877dcf78adf9445fd8e7bfce84af5c8e2`) at **`2026-12-27 10:45:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `michael-simon-sobolev-projection-bounds_v2.pdf.tsr` certifies `michael-simon-sobolev-projection-bounds_v2.pdf` (SHA-256 `681bc0927be84dc6c0560d3772677d24f7ecb59619612842b4ba15a3692c585d`) at **`2026-12-27 10:45:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `26b0fe40c79069edc638ed9529c3bdc877dcf78adf9445fd8e7bfce84af5c8e2`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `michael-simon-sobolev-projection-bounds_v2.pdf.ots` certifies `michael-simon-sobolev-projection-bounds_v2.pdf` (SHA-256 `681bc0927be84dc6c0560d3772677d24f7ecb59619612842b4ba15a3692c585d`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25683501
- **GitHub:** https://github.com/david44hello/paper_michael-simon-sobolev-projection-bounds/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25683501`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_michael-simon-sobolev-projection-bounds/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_michael-simon-sobolev-projection-bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_michael-simon-sobolev-projection-bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `michael-simon-sobolev-projection-bounds_v2.pdf` and `michael-simon-sobolev-projection-bounds_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
