# Cryptographic Timestamp Proof — paper_biharmonic_hypersurfaces (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_biharmonic_hypersurfaces (v1)`
- **Proof Package Generated:** `2026-12-26 04:55:32 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0479bb7540f9d7d0426cf47d9f6f02299cbe6a62f93922e066c48e4e38e95406`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 04:55:26 UTC** (signed by DigiCert, serial `0x176C3D4A2BB6E7BB634CB7058085EE64`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 04:55 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `biharmonic_hypersurfaces_v1.pdf` | 446,410 | `fd79a7c9fb2c52a09bc7da24a39aec5543288e79d0358536e9bdd5a4e8ab1081` |
| `biharmonic_hypersurfaces_v1.tex` | 53,767 | `8bd045154a2c3816fea3f6a6b72715e0ec53179ea631ac48607ee5760605b873` |
| `biharmonic_hypersurfaces_v1_source.zip` | 18,892 | `34085871e1d860aff9c9040e0eb0b8a448c27679a59f8bbb473e3afd9476d730` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0479bb7540f9d7d0426cf47d9f6f02299cbe6a62f93922e066c48e4e38e95406`) at **`2026-12-26 04:55:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `biharmonic_hypersurfaces_v1.pdf.tsr` certifies `biharmonic_hypersurfaces_v1.pdf` (SHA-256 `fd79a7c9fb2c52a09bc7da24a39aec5543288e79d0358536e9bdd5a4e8ab1081`) at **`2026-12-26 04:55:26 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0479bb7540f9d7d0426cf47d9f6f02299cbe6a62f93922e066c48e4e38e95406`) — **Pending Bitcoin confirmation — submitted 2026-12-26 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `biharmonic_hypersurfaces_v1.pdf.ots` certifies `biharmonic_hypersurfaces_v1.pdf` (SHA-256 `fd79a7c9fb2c52a09bc7da24a39aec5543288e79d0358536e9bdd5a4e8ab1081`) — **Pending Bitcoin confirmation — submitted 2026-12-26 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25647170
- **GitHub:** https://github.com/david44hello/paper_biharmonic_hypersurfaces/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25647170`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_biharmonic_hypersurfaces/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_biharmonic_hypersurfaces`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_biharmonic_hypersurfaces (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `biharmonic_hypersurfaces_v1.pdf` and `biharmonic_hypersurfaces_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
