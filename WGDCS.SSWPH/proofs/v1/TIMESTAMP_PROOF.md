# Cryptographic Timestamp Proof — paper_pipe_flow_radial_growth (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_pipe_flow_radial_growth (v1)`
- **Proof Package Generated:** `2026-12-27 01:15:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c1cf3cb6757d72072ebeed9ac01f0a5d2784581d2ec00da2a2730e47af08be16`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 01:15:19 UTC** (signed by DigiCert, serial `0x8E7295A87907C6E378F24C95A59A1E18`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 01:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `pipe_radial_growth_v1.pdf` | 359,694 | `1e90da7b9a9ef827f1b579c8083723a821409b94177597ecaaea7c8643a7dd09` |
| `pipe_radial_growth_v1.tex` | 24,921 | `35b857a370f2e89289ec8763b7878a2c5ba8a03c4e6828d877392a624ee1fc69` |
| `pipe_radial_growth_v1_source.zip` | 10,042 | `37785a68325cc5845fa1feb7e20443e03e34ff21b3f02e4b0e9beaa0b92bc0b3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c1cf3cb6757d72072ebeed9ac01f0a5d2784581d2ec00da2a2730e47af08be16`) at **`2026-12-27 01:15:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `pipe_radial_growth_v1.pdf.tsr` certifies `pipe_radial_growth_v1.pdf` (SHA-256 `1e90da7b9a9ef827f1b579c8083723a821409b94177597ecaaea7c8643a7dd09`) at **`2026-12-27 01:15:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c1cf3cb6757d72072ebeed9ac01f0a5d2784581d2ec00da2a2730e47af08be16`) — **Pending Bitcoin confirmation — submitted 2026-12-27 01:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `pipe_radial_growth_v1.pdf.ots` certifies `pipe_radial_growth_v1.pdf` (SHA-256 `1e90da7b9a9ef827f1b579c8083723a821409b94177597ecaaea7c8643a7dd09`) — **Pending Bitcoin confirmation — submitted 2026-12-27 01:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25672146
- **GitHub:** https://github.com/david44hello/paper_pipe_flow_radial_growth/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25672146`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_pipe_flow_radial_growth/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_pipe_flow_radial_growth`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_pipe_flow_radial_growth (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `pipe_radial_growth_v1.pdf` and `pipe_radial_growth_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
