# Cryptographic Timestamp Proof — paper_planetary_stress_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_planetary_stress_laws (v1)`
- **Proof Package Generated:** `2026-12-30 03:25:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `108ddd9e42301394634e1a252a14801621db79f6c4cd7799bef31be26552ad23`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 03:25:06 UTC** (signed by DigiCert, serial `0x2A138FBE7354665FA3F059E109E59E53`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 03:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `planetary_stress_laws_v1.pdf` | 896,177 | `3efde2721cb66d4e94133ea76601f0a77d7b82a20c6b2a5bc6be389a99bd930d` |
| `planetary_stress_laws_v1.tex` | 209,084 | `580201864bb49220008408f6edab8f87a8b5f6f5123a4671573f474d3c98ea77` |
| `planetary_stress_laws_v1_source.zip` | 175,897 | `2d15d746d9174eee3d9d33511053f12352e85ae869a9d8ba3603c5700c952d90` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `108ddd9e42301394634e1a252a14801621db79f6c4cd7799bef31be26552ad23`) at **`2026-12-30 03:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `planetary_stress_laws_v1.pdf.tsr` certifies `planetary_stress_laws_v1.pdf` (SHA-256 `3efde2721cb66d4e94133ea76601f0a77d7b82a20c6b2a5bc6be389a99bd930d`) at **`2026-12-30 03:25:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `108ddd9e42301394634e1a252a14801621db79f6c4cd7799bef31be26552ad23`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `planetary_stress_laws_v1.pdf.ots` certifies `planetary_stress_laws_v1.pdf` (SHA-256 `3efde2721cb66d4e94133ea76601f0a77d7b82a20c6b2a5bc6be389a99bd930d`) — **Pending Bitcoin confirmation — submitted 2026-12-30 03:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25774421
- **GitHub:** https://github.com/david44hello/paper_planetary_stress_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25774421`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_planetary_stress_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_planetary_stress_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_planetary_stress_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `planetary_stress_laws_v1.pdf` and `planetary_stress_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
