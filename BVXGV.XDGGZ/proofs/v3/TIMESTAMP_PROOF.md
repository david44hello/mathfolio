# Cryptographic Timestamp Proof — paper_3d_elastic_adhesion_laws (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d_elastic_adhesion_laws (v3)`
- **Proof Package Generated:** `2026-12-28 04:00:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ab6d09c0e86d77acb97419b09726e727bf7d9df65e8b7a6a9c8069eeb5c9fa5d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 04:00:25 UTC** (signed by DigiCert, serial `0x8EB4F4FC1A10E6258608C93A45454239`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 04:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_elastic_adhesion_laws_v3.pdf` | 1,085,455 | `799d68c7a62835c439c74e28916a099cce64a951ca89b95d8e956c52b1933e62` |
| `3d_elastic_adhesion_laws_v3.tex` | 184,693 | `190b73f874995ae32e098e2d858f705a3b6b5243c3d93c3e7e5499cb87b314f6` |
| `3d_elastic_adhesion_laws_v3_source.zip` | 321,375 | `6080a803e6a72d5c8ddb955a9fdebca0fa232d687bb9643fb2a1d8c658e008ca` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ab6d09c0e86d77acb97419b09726e727bf7d9df65e8b7a6a9c8069eeb5c9fa5d`) at **`2026-12-28 04:00:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_elastic_adhesion_laws_v3.pdf.tsr` certifies `3d_elastic_adhesion_laws_v3.pdf` (SHA-256 `799d68c7a62835c439c74e28916a099cce64a951ca89b95d8e956c52b1933e62`) at **`2026-12-28 04:00:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ab6d09c0e86d77acb97419b09726e727bf7d9df65e8b7a6a9c8069eeb5c9fa5d`) — **Pending Bitcoin confirmation — submitted 2026-12-28 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_elastic_adhesion_laws_v3.pdf.ots` certifies `3d_elastic_adhesion_laws_v3.pdf` (SHA-256 `799d68c7a62835c439c74e28916a099cce64a951ca89b95d8e956c52b1933e62`) — **Pending Bitcoin confirmation — submitted 2026-12-28 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25704030
- **GitHub:** https://github.com/david44hello/paper_3d_elastic_adhesion_laws/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25704030`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d_elastic_adhesion_laws/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d_elastic_adhesion_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d_elastic_adhesion_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_elastic_adhesion_laws_v3.pdf` and `3d_elastic_adhesion_laws_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
