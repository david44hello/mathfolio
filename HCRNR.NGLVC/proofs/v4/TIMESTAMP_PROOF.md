# Cryptographic Timestamp Proof — paper_unconditional_null_affine_sections (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_unconditional_null_affine_sections (v4)`
- **Proof Package Generated:** `2027-01-01 23:10:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c85e4df18281cc7b664ff1fca178b44b1dc93cdbc93504f453d7baf14ac2b562`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 23:10:07 UTC** (signed by DigiCert, serial `0x205BC73D3708E3D4CBC5EAD0DBD6DB04`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 23:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `unconditional_null_affine_sections_v4.pdf` | 4,237,523 | `8272b2b226cb36870f44425b6acf443a84b5a1e8d1bcfbdc1b3e7f445b18b0a8` |
| `unconditional_null_affine_sections_v4.tex` | 2,076,589 | `c14d6ffb123571b27acccf72a26863cb2c5f45e6909dc40293e1dd577cb4c64f` |
| `unconditional_null_affine_sections_v4_source.zip` | 688,680 | `278097a1a1caec41515c0a9efa666cf2a825767ba27e3e30b5f1f9a58a1595eb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c85e4df18281cc7b664ff1fca178b44b1dc93cdbc93504f453d7baf14ac2b562`) at **`2027-01-01 23:10:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `unconditional_null_affine_sections_v4.pdf.tsr` certifies `unconditional_null_affine_sections_v4.pdf` (SHA-256 `8272b2b226cb36870f44425b6acf443a84b5a1e8d1bcfbdc1b3e7f445b18b0a8`) at **`2027-01-01 23:10:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c85e4df18281cc7b664ff1fca178b44b1dc93cdbc93504f453d7baf14ac2b562`) — **Pending Bitcoin confirmation — submitted 2027-01-01 23:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `unconditional_null_affine_sections_v4.pdf.ots` certifies `unconditional_null_affine_sections_v4.pdf` (SHA-256 `8272b2b226cb36870f44425b6acf443a84b5a1e8d1bcfbdc1b3e7f445b18b0a8`) — **Pending Bitcoin confirmation — submitted 2027-01-01 23:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25881030
- **GitHub:** https://github.com/david44hello/paper_unconditional_null_affine_sections/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25881030`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_unconditional_null_affine_sections/tree/v4`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_unconditional_null_affine_sections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_unconditional_null_affine_sections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `unconditional_null_affine_sections_v4.pdf` and `unconditional_null_affine_sections_v4.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
