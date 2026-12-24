# Cryptographic Timestamp Proof — paper_energy-of-doped-holes-hubbard-model (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_energy-of-doped-holes-hubbard-model (v1)`
- **Proof Package Generated:** `2026-12-24 04:00:24 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2471f96fbaf77fa40ee456334e301c6cfab87467a1f0a594ab65d93a4318e49a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 04:00:17 UTC** (signed by DigiCert, serial `0x50378D731006BE6F14D69D3EF507ACC6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 04:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `energy_of_doped_holes_hubbard_model_v1.pdf` | 509,121 | `6f51a8c95f3261b4e43a6ff07b652d2398e2214f52124462d03ae83b60c0bfa1` |
| `energy_of_doped_holes_hubbard_model_v1.tex` | 74,612 | `5659f5c33e57af7dd50d867316bc30dcd75ab3e21f0876fec4b67b55209f3d46` |
| `energy_of_doped_holes_hubbard_model_v1_source.zip` | 24,103 | `d15b64639da0f98d5a55358212810b076845d8a719f8bebabc4dc7f95f076a5d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2471f96fbaf77fa40ee456334e301c6cfab87467a1f0a594ab65d93a4318e49a`) at **`2026-12-24 04:00:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `energy_of_doped_holes_hubbard_model_v1.pdf.tsr` certifies `energy_of_doped_holes_hubbard_model_v1.pdf` (SHA-256 `6f51a8c95f3261b4e43a6ff07b652d2398e2214f52124462d03ae83b60c0bfa1`) at **`2026-12-24 04:00:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2471f96fbaf77fa40ee456334e301c6cfab87467a1f0a594ab65d93a4318e49a`) — **Pending Bitcoin confirmation — submitted 2026-12-24 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `energy_of_doped_holes_hubbard_model_v1.pdf.ots` certifies `energy_of_doped_holes_hubbard_model_v1.pdf` (SHA-256 `6f51a8c95f3261b4e43a6ff07b652d2398e2214f52124462d03ae83b60c0bfa1`) — **Pending Bitcoin confirmation — submitted 2026-12-24 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25587402
- **GitHub:** https://github.com/david44hello/paper_energy-of-doped-holes-hubbard-model/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25587402`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_energy-of-doped-holes-hubbard-model/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_energy-of-doped-holes-hubbard-model`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `energy_of_doped_holes_hubbard_model_v1.pdf` and `energy_of_doped_holes_hubbard_model_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
