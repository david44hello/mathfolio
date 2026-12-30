# Cryptographic Timestamp Proof — paper_simultaneous_illumination_parallel_planes (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_simultaneous_illumination_parallel_planes (v1)`
- **Proof Package Generated:** `2026-12-30 01:45:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7c45e2042e602da5e113f37a40fcfeca76555c6fa2a4e69f0107d5e1fe1db244`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 01:45:08 UTC** (signed by DigiCert, serial `0x37F33F8C7E23F66806E31885EAC84952`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 01:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `simultaneous_illumination_parallel_planes_v1.pdf` | 777,497 | `5d383241b2e572615bb5cc1fdc4528b0a94ebf0b3ecde5087ffb779ef26483ee` |
| `simultaneous_illumination_parallel_planes_v1.tex` | 220,397 | `b17d350c3df04c98164f236d701c0b4ef7340de4203c71c2f3b75f92c176e3be` |
| `simultaneous_illumination_parallel_planes_v1_source.zip` | 71,404 | `d2430157327452356a2f3108949f7fb5beedc2d082db237287c3751082920564` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7c45e2042e602da5e113f37a40fcfeca76555c6fa2a4e69f0107d5e1fe1db244`) at **`2026-12-30 01:45:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `simultaneous_illumination_parallel_planes_v1.pdf.tsr` certifies `simultaneous_illumination_parallel_planes_v1.pdf` (SHA-256 `5d383241b2e572615bb5cc1fdc4528b0a94ebf0b3ecde5087ffb779ef26483ee`) at **`2026-12-30 01:45:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7c45e2042e602da5e113f37a40fcfeca76555c6fa2a4e69f0107d5e1fe1db244`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `simultaneous_illumination_parallel_planes_v1.pdf.ots` certifies `simultaneous_illumination_parallel_planes_v1.pdf` (SHA-256 `5d383241b2e572615bb5cc1fdc4528b0a94ebf0b3ecde5087ffb779ef26483ee`) — **Pending Bitcoin confirmation — submitted 2026-12-30 01:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25773870
- **GitHub:** https://github.com/david44hello/paper_simultaneous_illumination_parallel_planes/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25773870`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_simultaneous_illumination_parallel_planes/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_simultaneous_illumination_parallel_planes`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_simultaneous_illumination_parallel_planes (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `simultaneous_illumination_parallel_planes_v1.pdf` and `simultaneous_illumination_parallel_planes_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
