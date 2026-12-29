# Cryptographic Timestamp Proof — paper_liouville_property_regular_covers (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_liouville_property_regular_covers (v1)`
- **Proof Package Generated:** `2026-12-29 13:16:01 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `46e73c134acdfd79cbeafc0f8221bb3f84d0bffad1859b69cebcdb5dc40cd33b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 13:15:55 UTC** (signed by DigiCert, serial `0xC935BB57E21FBB52DB277797E1636E5A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 13:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `liouville_property_regular_covers_v1.pdf` | 476,434 | `90d75709f7fc1a040b06f6ac0326295a7b537750adf95820d93588c67577cee8` |
| `liouville_property_regular_covers_v1.tex` | 64,369 | `5639837b59c13c0eb7bcddf06b20ba029f189db266e8d4f4f1287d341653c7bb` |
| `liouville_property_regular_covers_v1_source.zip` | 22,568 | `f2836ad49bd6c76b081e5639e848d22f00563770f10ce188e59b6c9abed3f963` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `46e73c134acdfd79cbeafc0f8221bb3f84d0bffad1859b69cebcdb5dc40cd33b`) at **`2026-12-29 13:15:55 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `liouville_property_regular_covers_v1.pdf.tsr` certifies `liouville_property_regular_covers_v1.pdf` (SHA-256 `90d75709f7fc1a040b06f6ac0326295a7b537750adf95820d93588c67577cee8`) at **`2026-12-29 13:15:55 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `46e73c134acdfd79cbeafc0f8221bb3f84d0bffad1859b69cebcdb5dc40cd33b`) — **Pending Bitcoin confirmation — submitted 2026-12-29 13:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `liouville_property_regular_covers_v1.pdf.ots` certifies `liouville_property_regular_covers_v1.pdf` (SHA-256 `90d75709f7fc1a040b06f6ac0326295a7b537750adf95820d93588c67577cee8`) — **Pending Bitcoin confirmation — submitted 2026-12-29 13:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25754603
- **GitHub:** https://github.com/david44hello/paper_liouville_property_regular_covers/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25754603`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_liouville_property_regular_covers/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_liouville_property_regular_covers`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_liouville_property_regular_covers (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `liouville_property_regular_covers_v1.pdf` and `liouville_property_regular_covers_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
