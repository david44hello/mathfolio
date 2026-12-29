# Cryptographic Timestamp Proof — paper_thermoelastic_damping_five_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_thermoelastic_damping_five_laws (v1)`
- **Proof Package Generated:** `2026-12-29 14:41:58 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `dcdf6b515b0a14d9f54a72333bb006a281ac49a82ea6f4291c2867f4e5f403e4`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 14:41:52 UTC** (signed by DigiCert, serial `0x2365C76AE519B964E5DD2A2086C8FFA2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 14:41 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `thermoelastic_damping_five_laws_v1.pdf` | 886,632 | `954572de483138444162f417b95e6d5c8fee2625550709a4f3bdc96a26a06aba` |
| `thermoelastic_damping_five_laws_v1.tex` | 175,851 | `1ab6706e414df8df67c572e2a8b2c6dc74b1aa39ce70da0a635e29c47cd3749c` |
| `thermoelastic_damping_five_laws_v1_source.zip` | 185,049 | `ab2de2b544062ba991871162fdc702eae79e60d5096b2eec50a93ac0b00c7d57` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `dcdf6b515b0a14d9f54a72333bb006a281ac49a82ea6f4291c2867f4e5f403e4`) at **`2026-12-29 14:41:52 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `thermoelastic_damping_five_laws_v1.pdf.tsr` certifies `thermoelastic_damping_five_laws_v1.pdf` (SHA-256 `954572de483138444162f417b95e6d5c8fee2625550709a4f3bdc96a26a06aba`) at **`2026-12-29 14:41:52 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `dcdf6b515b0a14d9f54a72333bb006a281ac49a82ea6f4291c2867f4e5f403e4`) — **Pending Bitcoin confirmation — submitted 2026-12-29 14:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `thermoelastic_damping_five_laws_v1.pdf.ots` certifies `thermoelastic_damping_five_laws_v1.pdf` (SHA-256 `954572de483138444162f417b95e6d5c8fee2625550709a4f3bdc96a26a06aba`) — **Pending Bitcoin confirmation — submitted 2026-12-29 14:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25757606
- **GitHub:** https://github.com/david44hello/paper_thermoelastic_damping_five_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25757606`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_thermoelastic_damping_five_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_thermoelastic_damping_five_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_thermoelastic_damping_five_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `thermoelastic_damping_five_laws_v1.pdf` and `thermoelastic_damping_five_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
