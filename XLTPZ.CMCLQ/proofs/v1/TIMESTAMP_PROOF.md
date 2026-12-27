# Cryptographic Timestamp Proof — paper_capillary_wetting_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_capillary_wetting_laws (v1)`
- **Proof Package Generated:** `2026-12-27 23:55:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `dd9b3beaa42a7ccf5a51464b4cfde1bbf0dbcced50209161491d04016a9327df`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 23:55:28 UTC** (signed by DigiCert, serial `0x46645A7CCF43DF1CC9114187206062`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 23:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `capillary_wetting_laws_v1.pdf` | 1,089,312 | `d804a5004108ff433d70c1f52689298c15869ca25d7fa47af25e4d73a9c0e6e6` |
| `capillary_wetting_laws_v1.tex` | 196,847 | `089829a791c1b07d8e132a3de192b0861b7816ec33edd493189cc01f03615c25` |
| `capillary_wetting_laws_v1_source.zip` | 254,577 | `83bd5764bcafe8736f1d1041542bba4ea3a4a022d322ddfac5270f136f42cee0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `dd9b3beaa42a7ccf5a51464b4cfde1bbf0dbcced50209161491d04016a9327df`) at **`2026-12-27 23:55:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `capillary_wetting_laws_v1.pdf.tsr` certifies `capillary_wetting_laws_v1.pdf` (SHA-256 `d804a5004108ff433d70c1f52689298c15869ca25d7fa47af25e4d73a9c0e6e6`) at **`2026-12-27 23:55:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `dd9b3beaa42a7ccf5a51464b4cfde1bbf0dbcced50209161491d04016a9327df`) — **Pending Bitcoin confirmation — submitted 2026-12-27 23:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `capillary_wetting_laws_v1.pdf.ots` certifies `capillary_wetting_laws_v1.pdf` (SHA-256 `d804a5004108ff433d70c1f52689298c15869ca25d7fa47af25e4d73a9c0e6e6`) — **Pending Bitcoin confirmation — submitted 2026-12-27 23:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25700491
- **GitHub:** https://github.com/david44hello/paper_capillary_wetting_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25700491`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_capillary_wetting_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_capillary_wetting_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_capillary_wetting_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `capillary_wetting_laws_v1.pdf` and `capillary_wetting_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
