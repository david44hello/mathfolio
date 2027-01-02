# Cryptographic Timestamp Proof — paper_exceptional_speeds_sharp_gauges (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_exceptional_speeds_sharp_gauges (v1)`
- **Proof Package Generated:** `2027-01-02 04:39:15 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7b008215d7ba81429dc5825635775a976c1ee456d5f5f8d66eb229630bffc57f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 04:39:09 UTC** (signed by DigiCert, serial `0x9BE3AEEDCE05CC36783DFD58CD42C58D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 04:39 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `exceptional_speeds_sharp_gauges_v1.pdf` | 501,342 | `1e993b04f6a3925df1e70e5aadcd8a361c6f53188790f102391e387d7028b1f8` |
| `exceptional_speeds_sharp_gauges_v1.tex` | 80,662 | `7175a1ff0475f414be39753876226b031b9bc65f8e67998403e69306961e992f` |
| `exceptional_speeds_sharp_gauges_v1_source.zip` | 27,416 | `eabbe82a3a927b8a492763f2e7292e514e1de72191beeec5158338be6dbcd9db` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7b008215d7ba81429dc5825635775a976c1ee456d5f5f8d66eb229630bffc57f`) at **`2027-01-02 04:39:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `exceptional_speeds_sharp_gauges_v1.pdf.tsr` certifies `exceptional_speeds_sharp_gauges_v1.pdf` (SHA-256 `1e993b04f6a3925df1e70e5aadcd8a361c6f53188790f102391e387d7028b1f8`) at **`2027-01-02 04:39:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7b008215d7ba81429dc5825635775a976c1ee456d5f5f8d66eb229630bffc57f`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:39 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `exceptional_speeds_sharp_gauges_v1.pdf.ots` certifies `exceptional_speeds_sharp_gauges_v1.pdf` (SHA-256 `1e993b04f6a3925df1e70e5aadcd8a361c6f53188790f102391e387d7028b1f8`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:39 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25888616
- **GitHub:** https://github.com/david44hello/paper_exceptional_speeds_sharp_gauges/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25888616`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_exceptional_speeds_sharp_gauges/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_exceptional_speeds_sharp_gauges`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_exceptional_speeds_sharp_gauges (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `exceptional_speeds_sharp_gauges_v1.pdf` and `exceptional_speeds_sharp_gauges_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
