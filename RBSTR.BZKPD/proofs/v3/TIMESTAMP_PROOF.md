# Cryptographic Timestamp Proof — paper_hubbard-model-phase-separation-from-zero-doping (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-phase-separation-from-zero-doping (v3)`
- **Proof Package Generated:** `2026-12-31 16:00:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7c56c10f55eb0c1b5504536c391a0a3159eccaeadd1517bdc59bc9041f661d00`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 16:00:07 UTC** (signed by DigiCert, serial `0x7B75BD19DB482AB6E66B6D676C9121E2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 16:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_undoped_and_hole_rich_v3.pdf` | 839,031 | `618d61c484e4e90bc103fc01e3ac63563c95b923538599b08905373231cb4f6a` |
| `hubbard_model_undoped_and_hole_rich_v3.tex` | 144,543 | `e374ffb47d6b96ca0f03775bd307a130db26145b101b7cc76aa2f631f0565175` |
| `hubbard_model_undoped_and_hole_rich_v3_source.zip` | 161,846 | `3d98f26f7df1746a898d76805b5caa8a55b04131f7034857c319de58dacc5c6d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7c56c10f55eb0c1b5504536c391a0a3159eccaeadd1517bdc59bc9041f661d00`) at **`2026-12-31 16:00:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_undoped_and_hole_rich_v3.pdf.tsr` certifies `hubbard_model_undoped_and_hole_rich_v3.pdf` (SHA-256 `618d61c484e4e90bc103fc01e3ac63563c95b923538599b08905373231cb4f6a`) at **`2026-12-31 16:00:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7c56c10f55eb0c1b5504536c391a0a3159eccaeadd1517bdc59bc9041f661d00`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_undoped_and_hole_rich_v3.pdf.ots` certifies `hubbard_model_undoped_and_hole_rich_v3.pdf` (SHA-256 `618d61c484e4e90bc103fc01e3ac63563c95b923538599b08905373231cb4f6a`) — **Pending Bitcoin confirmation — submitted 2026-12-31 16:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25838475
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-phase-separation-from-zero-doping/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25838475`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-phase-separation-from-zero-doping/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-phase-separation-from-zero-doping`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-phase-separation-from-zero-doping (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_undoped_and_hole_rich_v3.pdf` and `hubbard_model_undoped_and_hole_rich_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
