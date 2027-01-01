# Cryptographic Timestamp Proof — paper_boltzmann_landau_fisher_relaxation (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_boltzmann_landau_fisher_relaxation (v2)`
- **Proof Package Generated:** `2027-01-01 03:35:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `ef43a2d6133c628007dd051816120d17104bc8fc3a60888f9fd351ba6d0bfbea`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 03:35:06 UTC** (signed by DigiCert, serial `0x9A901706D5AA3AFD74285D737A90C706`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 03:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `boltzmann_landau_fisher_relaxation_v2.pdf` | 838,120 | `213530011dcc170e72540db8ce4cf4180f28ca4f28e88b77c0e7c5e4ef531aa2` |
| `boltzmann_landau_fisher_relaxation_v2.tex` | 210,109 | `059abc7c8f76a52ba432916327df5ee5abd8e19ce98d7fc33911873e0f03bb65` |
| `boltzmann_landau_fisher_relaxation_v2_source.zip` | 59,135 | `c74c965ce3122ccf9e594427648bb2452a77d9684df0acff2b423f9c06e9b39d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `ef43a2d6133c628007dd051816120d17104bc8fc3a60888f9fd351ba6d0bfbea`) at **`2027-01-01 03:35:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `boltzmann_landau_fisher_relaxation_v2.pdf.tsr` certifies `boltzmann_landau_fisher_relaxation_v2.pdf` (SHA-256 `213530011dcc170e72540db8ce4cf4180f28ca4f28e88b77c0e7c5e4ef531aa2`) at **`2027-01-01 03:35:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `ef43a2d6133c628007dd051816120d17104bc8fc3a60888f9fd351ba6d0bfbea`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `boltzmann_landau_fisher_relaxation_v2.pdf.ots` certifies `boltzmann_landau_fisher_relaxation_v2.pdf` (SHA-256 `213530011dcc170e72540db8ce4cf4180f28ca4f28e88b77c0e7c5e4ef531aa2`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25857000
- **GitHub:** https://github.com/david44hello/paper_boltzmann_landau_fisher_relaxation/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25857000`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_boltzmann_landau_fisher_relaxation/tree/v2`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_boltzmann_landau_fisher_relaxation`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_boltzmann_landau_fisher_relaxation (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `boltzmann_landau_fisher_relaxation_v2.pdf` and `boltzmann_landau_fisher_relaxation_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
