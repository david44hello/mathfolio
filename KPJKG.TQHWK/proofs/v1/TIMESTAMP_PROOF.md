# Cryptographic Timestamp Proof — paper_hubbard-model-strong-repulsion-heating-widens-two-phase-region (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-strong-repulsion-heating-widens-two-phase-region (v1)`
- **Proof Package Generated:** `2026-12-24 18:55:17 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `982c2908214bb9086800f9e42988ec4cf74da4cd000daa41f5282064d7ceb670`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 18:55:11 UTC** (signed by DigiCert, serial `0x8B0CC40EC14F74ECFC6C78948176611D`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 18:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_strong_repulsion_heating_widens_two_phase_region_v1.pdf` | 502,867 | `f9dc3edcc41f1a6cdfa939270957c7c68e83be90f33660d71ea6924ad88e7072` |
| `hubbard_model_strong_repulsion_heating_widens_two_phase_region_v1.tex` | 75,156 | `9ea8f91aecc573cd9b005da9be1672a01557f9d03f4dcfbd15b7693ae63a3536` |
| `hubbard_model_strong_repulsion_heating_widens_two_phase_region_v1_source.zip` | 23,605 | `d8c484759b9d277194553615e78127fb840054d8ed134845715cab9d537fd6d9` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `982c2908214bb9086800f9e42988ec4cf74da4cd000daa41f5282064d7ceb670`) at **`2026-12-24 18:55:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_strong_repulsion_heating_widens_two_phase_region_v1.pdf.tsr` certifies `hubbard_model_strong_repulsion_heating_widens_two_phase_region_v1.pdf` (SHA-256 `f9dc3edcc41f1a6cdfa939270957c7c68e83be90f33660d71ea6924ad88e7072`) at **`2026-12-24 18:55:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `982c2908214bb9086800f9e42988ec4cf74da4cd000daa41f5282064d7ceb670`) — **Pending Bitcoin confirmation — submitted 2026-12-24 18:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_strong_repulsion_heating_widens_two_phase_region_v1.pdf.ots` certifies `hubbard_model_strong_repulsion_heating_widens_two_phase_region_v1.pdf` (SHA-256 `f9dc3edcc41f1a6cdfa939270957c7c68e83be90f33660d71ea6924ad88e7072`) — **Pending Bitcoin confirmation — submitted 2026-12-24 18:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25608620
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-strong-repulsion-heating-widens-two-phase-region/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25608620`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-strong-repulsion-heating-widens-two-phase-region/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-strong-repulsion-heating-widens-two-phase-region`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-strong-repulsion-heating-widens-two-phase-region (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_strong_repulsion_heating_widens_two_phase_region_v1.pdf` and `hubbard_model_strong_repulsion_heating_widens_two_phase_region_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
