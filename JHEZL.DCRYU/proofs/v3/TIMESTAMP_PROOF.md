# Cryptographic Timestamp Proof — paper_kusner-7d-manhattan-14 (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_kusner-7d-manhattan-14 (v3)`
- **Proof Package Generated:** `2026-12-30 22:10:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `5e92a10c07968444a88d0b43cce42d9a17d363020d798bc611ac699b7eba9864`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 22:10:07 UTC** (signed by DigiCert, serial `0xDD25683A8063E6E870F0F7079D868370`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 22:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `goel_kusner_7d_v3.pdf` | 721,495 | `fd77e97f57183cfe0d9d40fb2ad3ef0b3bd04751ccb1b987570fb42464004393` |
| `goel_kusner_7d_v3.tex` | 83,080 | `173d94855f72737e0a4ca91b05112f3899c6b0e36b7432cfd1ba3afe263abff3` |
| `goel_kusner_7d_v3_source.zip` | 149,219 | `079614b0d44074e6746da577961b8bcd85b31786305e83dd63663651153585b7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `5e92a10c07968444a88d0b43cce42d9a17d363020d798bc611ac699b7eba9864`) at **`2026-12-30 22:10:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `goel_kusner_7d_v3.pdf.tsr` certifies `goel_kusner_7d_v3.pdf` (SHA-256 `fd77e97f57183cfe0d9d40fb2ad3ef0b3bd04751ccb1b987570fb42464004393`) at **`2026-12-30 22:10:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `5e92a10c07968444a88d0b43cce42d9a17d363020d798bc611ac699b7eba9864`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `goel_kusner_7d_v3.pdf.ots` certifies `goel_kusner_7d_v3.pdf` (SHA-256 `fd77e97f57183cfe0d9d40fb2ad3ef0b3bd04751ccb1b987570fb42464004393`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25811304
- **GitHub:** https://github.com/david44hello/paper_kusner-7d-manhattan-14/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25811304`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_kusner-7d-manhattan-14/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_kusner-7d-manhattan-14`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_kusner-7d-manhattan-14 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `goel_kusner_7d_v3.pdf` and `goel_kusner_7d_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
