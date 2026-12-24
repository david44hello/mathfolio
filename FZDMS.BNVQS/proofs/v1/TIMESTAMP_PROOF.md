# Cryptographic Timestamp Proof — paper_hubbard-model-infinite-repulsion-phase-separation-on-heating (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-infinite-repulsion-phase-separation-on-heating (v1)`
- **Proof Package Generated:** `2026-12-24 17:20:41 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `266fcf9efc99af2a0601af2bd60386e8bf309d1118e113840c536622825a4c97`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 17:20:34 UTC** (signed by DigiCert, serial `0x4966E4E3908BCD96E6C124DE3D23EC22`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 17:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_infinite_repulsion_phase_separation_on_heating_v1.pdf` | 553,660 | `2532ed318782183f673c148db995f2181e85e61e75b68945c4dd0a92084218fc` |
| `hubbard_model_infinite_repulsion_phase_separation_on_heating_v1.tex` | 102,074 | `c619bb0f4e606221e1c28da8d725b4839155a36d42beb963d8b5a51b7f1f222b` |
| `hubbard_model_infinite_repulsion_phase_separation_on_heating_v1_source.zip` | 31,642 | `4ad40d398e28b695ef0fddd4ad04d8622551275bb4c90b8a2aa5e48e33527dde` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `266fcf9efc99af2a0601af2bd60386e8bf309d1118e113840c536622825a4c97`) at **`2026-12-24 17:20:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_infinite_repulsion_phase_separation_on_heating_v1.pdf.tsr` certifies `hubbard_model_infinite_repulsion_phase_separation_on_heating_v1.pdf` (SHA-256 `2532ed318782183f673c148db995f2181e85e61e75b68945c4dd0a92084218fc`) at **`2026-12-24 17:20:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `266fcf9efc99af2a0601af2bd60386e8bf309d1118e113840c536622825a4c97`) — **Pending Bitcoin confirmation — submitted 2026-12-24 17:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_infinite_repulsion_phase_separation_on_heating_v1.pdf.ots` certifies `hubbard_model_infinite_repulsion_phase_separation_on_heating_v1.pdf` (SHA-256 `2532ed318782183f673c148db995f2181e85e61e75b68945c4dd0a92084218fc`) — **Pending Bitcoin confirmation — submitted 2026-12-24 17:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25607655
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-infinite-repulsion-phase-separation-on-heating/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25607655`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-infinite-repulsion-phase-separation-on-heating/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-infinite-repulsion-phase-separation-on-heating`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-infinite-repulsion-phase-separation-on-heating (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_infinite_repulsion_phase_separation_on_heating_v1.pdf` and `hubbard_model_infinite_repulsion_phase_separation_on_heating_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
