# Cryptographic Timestamp Proof — paper_hubbard-model-exact-phase-separation (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-exact-phase-separation (v2)`
- **Proof Package Generated:** `2026-12-29 09:05:58 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `54f5f30af66ba075a87b59b439c64d4a5bb3029b53dd7f979d901bb44cc0cf95`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:05:52 UTC** (signed by DigiCert, serial `0xCDDA0D168B65B3F990C78AF34E1D0109`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_two_phases_v2.pdf` | 573,302 | `9848af5b10b74dc11e736caa903b74370bb8dceeba56193cb19d4fe3e06db25b` |
| `hubbard_model_two_phases_v2.tex` | 105,499 | `92a913ef332dcbafc22d9aa1e5b719c7fb48338c44755a7440049902e0ed9e19` |
| `hubbard_model_two_phases_v2_source.zip` | 33,426 | `20d6f65a2a9c50bc9b3e15ca03a75425dd2d91a5b367e1d76482809a2dc6d007` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `54f5f30af66ba075a87b59b439c64d4a5bb3029b53dd7f979d901bb44cc0cf95`) at **`2026-12-29 09:05:52 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_two_phases_v2.pdf.tsr` certifies `hubbard_model_two_phases_v2.pdf` (SHA-256 `9848af5b10b74dc11e736caa903b74370bb8dceeba56193cb19d4fe3e06db25b`) at **`2026-12-29 09:05:52 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `54f5f30af66ba075a87b59b439c64d4a5bb3029b53dd7f979d901bb44cc0cf95`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_two_phases_v2.pdf.ots` certifies `hubbard_model_two_phases_v2.pdf` (SHA-256 `9848af5b10b74dc11e736caa903b74370bb8dceeba56193cb19d4fe3e06db25b`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25746974
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-exact-phase-separation/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25746974`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-exact-phase-separation/tree/v2`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-exact-phase-separation`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-exact-phase-separation (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_two_phases_v2.pdf` and `hubbard_model_two_phases_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
