# Cryptographic Timestamp Proof — paper_strong-repulsion-phase-separation-hubbard-model (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_strong-repulsion-phase-separation-hubbard-model (v1)`
- **Proof Package Generated:** `2026-12-24 10:15:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1ee20bd11a303174a9a104a4bbbcbdc72e75c15e1fc9e2d580f04537b4f878ec`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 10:15:17 UTC** (signed by DigiCert, serial `0x350CA08FE377F221E937BDEDE7652B52`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 10:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `strong_repulsion_hubbard_model_v1.pdf` | 470,027 | `e9571a353b19bc1c304674c08243e10155be3207e3dfd12ab7bd83ac6124c2c9` |
| `strong_repulsion_hubbard_model_v1.tex` | 61,661 | `11a7c83787fc9d55312623d1b09f541fe7c28ee961715af09d8135b07fe93467` |
| `strong_repulsion_hubbard_model_v1_source.zip` | 21,053 | `448d0d51839b7bad8b4078ac6a0aedfed89c77d848f2077f96d9b52fe307ca6a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1ee20bd11a303174a9a104a4bbbcbdc72e75c15e1fc9e2d580f04537b4f878ec`) at **`2026-12-24 10:15:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `strong_repulsion_hubbard_model_v1.pdf.tsr` certifies `strong_repulsion_hubbard_model_v1.pdf` (SHA-256 `e9571a353b19bc1c304674c08243e10155be3207e3dfd12ab7bd83ac6124c2c9`) at **`2026-12-24 10:15:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1ee20bd11a303174a9a104a4bbbcbdc72e75c15e1fc9e2d580f04537b4f878ec`) — **Pending Bitcoin confirmation — submitted 2026-12-24 10:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `strong_repulsion_hubbard_model_v1.pdf.ots` certifies `strong_repulsion_hubbard_model_v1.pdf` (SHA-256 `e9571a353b19bc1c304674c08243e10155be3207e3dfd12ab7bd83ac6124c2c9`) — **Pending Bitcoin confirmation — submitted 2026-12-24 10:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25595530
- **GitHub:** https://github.com/david44hello/paper_strong-repulsion-phase-separation-hubbard-model/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25595530`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_strong-repulsion-phase-separation-hubbard-model/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_strong-repulsion-phase-separation-hubbard-model`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_strong-repulsion-phase-separation-hubbard-model (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `strong_repulsion_hubbard_model_v1.pdf` and `strong_repulsion_hubbard_model_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
