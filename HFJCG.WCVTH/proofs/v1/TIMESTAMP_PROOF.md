# Cryptographic Timestamp Proof — paper_atmospheric_escape_bounds (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_atmospheric_escape_bounds (v1)`
- **Proof Package Generated:** `2026-12-26 11:50:50 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `40a257557e06bb59a0223a6d3ca1321ea4e674a7504547e009c941d73252e8ab`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 11:50:44 UTC** (signed by DigiCert, serial `0x104CDE8ACE3C222CA8635AFD6B02EDA0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 11:50 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `radiative_cooling_caps_atmospheric_outflow_v1.pdf` | 1,138,661 | `34e8214846eeceb9e03104dea64b544fc760bf52ecc0c2824b95049b06d9668a` |
| `radiative_cooling_caps_atmospheric_outflow_v1.tex` | 189,060 | `473cf3e212b8df5b15e7cdbcaa55db7d8cdfc72fbaba25c5f587805762e98c59` |
| `radiative_cooling_caps_atmospheric_outflow_v1_source.zip` | 363,026 | `f1aa81a199605306cf33e5f9e8d9ae2e104bb790741cc4fdb2fe1796a4e9e82e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `40a257557e06bb59a0223a6d3ca1321ea4e674a7504547e009c941d73252e8ab`) at **`2026-12-26 11:50:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `radiative_cooling_caps_atmospheric_outflow_v1.pdf.tsr` certifies `radiative_cooling_caps_atmospheric_outflow_v1.pdf` (SHA-256 `34e8214846eeceb9e03104dea64b544fc760bf52ecc0c2824b95049b06d9668a`) at **`2026-12-26 11:50:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `40a257557e06bb59a0223a6d3ca1321ea4e674a7504547e009c941d73252e8ab`) — **Pending Bitcoin confirmation — submitted 2026-12-26 11:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `radiative_cooling_caps_atmospheric_outflow_v1.pdf.ots` certifies `radiative_cooling_caps_atmospheric_outflow_v1.pdf` (SHA-256 `34e8214846eeceb9e03104dea64b544fc760bf52ecc0c2824b95049b06d9668a`) — **Pending Bitcoin confirmation — submitted 2026-12-26 11:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25655145
- **GitHub:** https://github.com/david44hello/paper_atmospheric_escape_bounds/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25655145`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_atmospheric_escape_bounds/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_atmospheric_escape_bounds`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_atmospheric_escape_bounds (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `radiative_cooling_caps_atmospheric_outflow_v1.pdf` and `radiative_cooling_caps_atmospheric_outflow_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
