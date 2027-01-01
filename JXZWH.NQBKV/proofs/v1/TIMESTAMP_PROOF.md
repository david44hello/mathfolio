# Cryptographic Timestamp Proof — paper_boltzmann_landau_fisher_relaxation (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_boltzmann_landau_fisher_relaxation (v1)`
- **Proof Package Generated:** `2027-01-01 02:30:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4259abe4ab56c130d2bd027d4a14947ae0e874cf9af36602d437066a3d226b73`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 02:30:06 UTC** (signed by DigiCert, serial `0x6D2CBA7D0B57EFFE9196C846E730BFF9`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 02:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `boltzmann_landau_fisher_relaxation_v1.pdf` | 838,173 | `33f2a4016e973cfb15d58aa8184fa79605c93a930a258d2f2452d265a6ee0c60` |
| `boltzmann_landau_fisher_relaxation_v1.tex` | 209,860 | `4787c3c9b08bb517b2d9890d61e4ebedb4cfbc79e38b3f443c0226f2af88eb78` |
| `boltzmann_landau_fisher_relaxation_v1_source.zip` | 59,098 | `3474480a5f925ddef591cbce232d54b66a954499840790071ee805a893a9eb97` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4259abe4ab56c130d2bd027d4a14947ae0e874cf9af36602d437066a3d226b73`) at **`2027-01-01 02:30:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `boltzmann_landau_fisher_relaxation_v1.pdf.tsr` certifies `boltzmann_landau_fisher_relaxation_v1.pdf` (SHA-256 `33f2a4016e973cfb15d58aa8184fa79605c93a930a258d2f2452d265a6ee0c60`) at **`2027-01-01 02:30:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4259abe4ab56c130d2bd027d4a14947ae0e874cf9af36602d437066a3d226b73`) — **Pending Bitcoin confirmation — submitted 2027-01-01 02:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `boltzmann_landau_fisher_relaxation_v1.pdf.ots` certifies `boltzmann_landau_fisher_relaxation_v1.pdf` (SHA-256 `33f2a4016e973cfb15d58aa8184fa79605c93a930a258d2f2452d265a6ee0c60`) — **Pending Bitcoin confirmation — submitted 2027-01-01 02:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25855913
- **GitHub:** https://github.com/david44hello/paper_boltzmann_landau_fisher_relaxation/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25855913`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_boltzmann_landau_fisher_relaxation/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_boltzmann_landau_fisher_relaxation`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_boltzmann_landau_fisher_relaxation (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `boltzmann_landau_fisher_relaxation_v1.pdf` and `boltzmann_landau_fisher_relaxation_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
