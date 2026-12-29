# Cryptographic Timestamp Proof — paper_hadwiger_illumination_common_vertex (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_common_vertex (v1)`
- **Proof Package Generated:** `2026-12-29 07:55:49 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3dfbc0ed48e5a45ec8f27e7fd5279201ef5ea4b711f68ae91eb5b2e4b53077ec`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 07:55:43 UTC** (signed by DigiCert, serial `0xD25507B010EB8A03039EB7293326D607`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 07:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_common_vertex_v1.pdf` | 681,983 | `5e6878eb0db9e5f29030d9bd22858e726555562d91b3266b396028cca7152afb` |
| `hadwiger_illumination_common_vertex_v1.tex` | 171,436 | `b641aeccc3d377fb8b9432b3e72cd2896c70f77b7a03d1ab7946ac14c14b63da` |
| `hadwiger_illumination_common_vertex_v1_source.zip` | 53,049 | `abc203bea5ec5d3dd690b4275b9df334f0b6fd1359aded53ee2aa5da534316b9` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3dfbc0ed48e5a45ec8f27e7fd5279201ef5ea4b711f68ae91eb5b2e4b53077ec`) at **`2026-12-29 07:55:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_common_vertex_v1.pdf.tsr` certifies `hadwiger_illumination_common_vertex_v1.pdf` (SHA-256 `5e6878eb0db9e5f29030d9bd22858e726555562d91b3266b396028cca7152afb`) at **`2026-12-29 07:55:43 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3dfbc0ed48e5a45ec8f27e7fd5279201ef5ea4b711f68ae91eb5b2e4b53077ec`) — **Pending Bitcoin confirmation — submitted 2026-12-29 07:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_common_vertex_v1.pdf.ots` certifies `hadwiger_illumination_common_vertex_v1.pdf` (SHA-256 `5e6878eb0db9e5f29030d9bd22858e726555562d91b3266b396028cca7152afb`) — **Pending Bitcoin confirmation — submitted 2026-12-29 07:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25744263
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_common_vertex/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25744263`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_common_vertex/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_common_vertex`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_common_vertex (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_common_vertex_v1.pdf` and `hadwiger_illumination_common_vertex_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
