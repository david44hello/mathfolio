# Cryptographic Timestamp Proof — paper_hubbard-model-phase-separation-low-temperature-infinite-repulsion (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-phase-separation-low-temperature-infinite-repulsion (v1)`
- **Proof Package Generated:** `2026-12-24 16:06:18 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b40d6bf9544dacf5bb5da85b2e3726441a81943564949e7ab068ee3e1fcb6adc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 16:06:12 UTC** (signed by DigiCert, serial `0x11EA3E2B5F98A38DA9004F129B7946CC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 16:06 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_phase_separation_low_temperature_infinite_repulsion_v1.pdf` | 657,292 | `53582e6bcd8241dc3f0471e6d71d1dcda07d7840d39640f629e223566890fcd7` |
| `hubbard_model_phase_separation_low_temperature_infinite_repulsion_v1.tex` | 149,519 | `cc34690809d0d2c3491b7a2dfca285348d975a24a9600c92a3a0528ddead085d` |
| `hubbard_model_phase_separation_low_temperature_infinite_repulsion_v1_source.zip` | 44,926 | `1c8f6527fe2ece8c0167d4fc82772f0c6a84d2e508a0a55421d6b490b3e371c3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b40d6bf9544dacf5bb5da85b2e3726441a81943564949e7ab068ee3e1fcb6adc`) at **`2026-12-24 16:06:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_phase_separation_low_temperature_infinite_repulsion_v1.pdf.tsr` certifies `hubbard_model_phase_separation_low_temperature_infinite_repulsion_v1.pdf` (SHA-256 `53582e6bcd8241dc3f0471e6d71d1dcda07d7840d39640f629e223566890fcd7`) at **`2026-12-24 16:06:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b40d6bf9544dacf5bb5da85b2e3726441a81943564949e7ab068ee3e1fcb6adc`) — **Pending Bitcoin confirmation — submitted 2026-12-24 16:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_phase_separation_low_temperature_infinite_repulsion_v1.pdf.ots` certifies `hubbard_model_phase_separation_low_temperature_infinite_repulsion_v1.pdf` (SHA-256 `53582e6bcd8241dc3f0471e6d71d1dcda07d7840d39640f629e223566890fcd7`) — **Pending Bitcoin confirmation — submitted 2026-12-24 16:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25606441
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-phase-separation-low-temperature-infinite-repulsion/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25606441`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-phase-separation-low-temperature-infinite-repulsion/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-phase-separation-low-temperature-infinite-repulsion`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_phase_separation_low_temperature_infinite_repulsion_v1.pdf` and `hubbard_model_phase_separation_low_temperature_infinite_repulsion_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
