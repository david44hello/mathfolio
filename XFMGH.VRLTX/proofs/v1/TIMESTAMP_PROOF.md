# Cryptographic Timestamp Proof — paper_multiparameter_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_multiparameter_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 01:27:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `02078a016f5528850903239986ac2461c8a3d9244e8341e2754365b93ef40b7b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 01:27:06 UTC** (signed by DigiCert, serial `0x71E837F1BA8D1F138AD6F907C2CF2D47`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 01:27 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `multiparameter_peeling_v1.pdf` | 688,076 | `7ca50b9a613b12ead9d86111fefdf2c22fac360cd5384c8a7284fbf030f19d86` |
| `multiparameter_peeling_v1.tex` | 111,978 | `12c91948560152351a8bca6d99271663727a86ce53d3ddce0b7262b7e5e39620` |
| `multiparameter_peeling_v1_source.zip` | 34,402 | `20ccab776383bc952f33a284ead57f298d17e557e78cc0c74536bb64835d1eaa` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `02078a016f5528850903239986ac2461c8a3d9244e8341e2754365b93ef40b7b`) at **`2027-01-02 01:27:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `multiparameter_peeling_v1.pdf.tsr` certifies `multiparameter_peeling_v1.pdf` (SHA-256 `7ca50b9a613b12ead9d86111fefdf2c22fac360cd5384c8a7284fbf030f19d86`) at **`2027-01-02 01:27:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `02078a016f5528850903239986ac2461c8a3d9244e8341e2754365b93ef40b7b`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `multiparameter_peeling_v1.pdf.ots` certifies `multiparameter_peeling_v1.pdf` (SHA-256 `7ca50b9a613b12ead9d86111fefdf2c22fac360cd5384c8a7284fbf030f19d86`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:27 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25885595
- **GitHub:** https://github.com/david44hello/paper_multiparameter_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25885595`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_multiparameter_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_multiparameter_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_multiparameter_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `multiparameter_peeling_v1.pdf` and `multiparameter_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
