# Cryptographic Timestamp Proof — paper_charged_particle_optics_five_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_charged_particle_optics_five_laws (v1)`
- **Proof Package Generated:** `2026-12-29 17:36:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1ac8cd7026a349b3384c7045dbd9aeae1077d19e7491053eb86e4626a095321a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 17:36:16 UTC** (signed by DigiCert, serial `0x0F0F2FD92DF8FE0C15B32ACB35963D7C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 17:36 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `charged_particle_optics_five_laws_v1.pdf` | 979,896 | `5db15379f7c27d5665fa9478fcc63bb8c9016181fa589261c7e5bf768675a0c7` |
| `charged_particle_optics_five_laws_v1.tex` | 204,811 | `53c4027ac94d1ab80013bab0a5d4368ebb6a9893d1193c501ccb5bab0595358e` |
| `charged_particle_optics_five_laws_v1_source.zip` | 233,116 | `8828648c2e96c8ac775c282b8a3e743d84aaec09eabd3cc4d520dbb3a80d53d2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1ac8cd7026a349b3384c7045dbd9aeae1077d19e7491053eb86e4626a095321a`) at **`2026-12-29 17:36:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `charged_particle_optics_five_laws_v1.pdf.tsr` certifies `charged_particle_optics_five_laws_v1.pdf` (SHA-256 `5db15379f7c27d5665fa9478fcc63bb8c9016181fa589261c7e5bf768675a0c7`) at **`2026-12-29 17:36:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1ac8cd7026a349b3384c7045dbd9aeae1077d19e7491053eb86e4626a095321a`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `charged_particle_optics_five_laws_v1.pdf.ots` certifies `charged_particle_optics_five_laws_v1.pdf` (SHA-256 `5db15379f7c27d5665fa9478fcc63bb8c9016181fa589261c7e5bf768675a0c7`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25762807
- **GitHub:** https://github.com/david44hello/paper_charged_particle_optics_five_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25762807`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_charged_particle_optics_five_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_charged_particle_optics_five_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_charged_particle_optics_five_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `charged_particle_optics_five_laws_v1.pdf` and `charged_particle_optics_five_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
