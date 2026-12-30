# Cryptographic Timestamp Proof — paper_d4_universal_gaussian_optimality (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_d4_universal_gaussian_optimality (v1)`
- **Proof Package Generated:** `2026-12-30 03:52:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cd334b7cd437c7dd1238921fde41ace153c8f266dfc56846ed0f83e3535e6fb3`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 03:52:31 UTC** (signed by DigiCert, serial `0x864AC1AC1B07B02963E61227A9DE0AA0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 03:52 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `d4_universal_gaussian_optimality_v1.pdf` | 1,296,305 | `bca7c05cbbef211a945300ee61631796779d84a8852d75681e15416ce41f5e24` |
| `d4_universal_gaussian_optimality_v1.tex` | 485,100 | `1b876e43beacdabe73d42c5d438a4021217c2b52482bea1d3295686ace7a3fc5` |
| `d4_universal_gaussian_optimality_v1_source.zip` | 170,296 | `04f79cdd14bf3971d34c2e7e85eb74dcf3420597237965db95b9791dc42c486b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cd334b7cd437c7dd1238921fde41ace153c8f266dfc56846ed0f83e3535e6fb3`) at **`2026-12-30 03:52:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `d4_universal_gaussian_optimality_v1.pdf.tsr` certifies `d4_universal_gaussian_optimality_v1.pdf` (SHA-256 `bca7c05cbbef211a945300ee61631796779d84a8852d75681e15416ce41f5e24`) at **`2026-12-30 03:52:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cd334b7cd437c7dd1238921fde41ace153c8f266dfc56846ed0f83e3535e6fb3`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:52 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `d4_universal_gaussian_optimality_v1.pdf.ots` certifies `d4_universal_gaussian_optimality_v1.pdf` (SHA-256 `bca7c05cbbef211a945300ee61631796779d84a8852d75681e15416ce41f5e24`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:52 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771574
- **GitHub:** https://github.com/david44hello/paper_d4_universal_gaussian_optimality/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771574`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_d4_universal_gaussian_optimality/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_d4_universal_gaussian_optimality`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_d4_universal_gaussian_optimality (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `d4_universal_gaussian_optimality_v1.pdf` and `d4_universal_gaussian_optimality_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
