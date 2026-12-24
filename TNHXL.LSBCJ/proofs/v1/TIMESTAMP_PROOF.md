# Cryptographic Timestamp Proof — paper_weak-exchange-phase-separation-t-j-model (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_weak-exchange-phase-separation-t-j-model (v1)`
- **Proof Package Generated:** `2026-12-24 09:45:24 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e49acc69a2ac757b807a0708c758dca368199c834e8108459187ca2e70813d6f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 09:45:17 UTC** (signed by DigiCert, serial `0xA241164B7FE4F5242C5D8F6CF7EFD06B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 09:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weak_exchange_t_j_model_v1.pdf` | 753,878 | `59bca106b90db37aaaa9fa6a62468f9d3010ad364723319615c9455c9aacfe44` |
| `weak_exchange_t_j_model_v1.tex` | 175,595 | `fad64244dbdeb0e4c3f21c6593dba638682330adc6ed214ae246660e3b04b8d8` |
| `weak_exchange_t_j_model_v1_source.zip` | 54,504 | `581248b6fc86023f9d695b53def50b0215f4b95e2a35a68b1f61fecc722174b3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e49acc69a2ac757b807a0708c758dca368199c834e8108459187ca2e70813d6f`) at **`2026-12-24 09:45:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weak_exchange_t_j_model_v1.pdf.tsr` certifies `weak_exchange_t_j_model_v1.pdf` (SHA-256 `59bca106b90db37aaaa9fa6a62468f9d3010ad364723319615c9455c9aacfe44`) at **`2026-12-24 09:45:17 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e49acc69a2ac757b807a0708c758dca368199c834e8108459187ca2e70813d6f`) — **Pending Bitcoin confirmation — submitted 2026-12-24 09:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `weak_exchange_t_j_model_v1.pdf.ots` certifies `weak_exchange_t_j_model_v1.pdf` (SHA-256 `59bca106b90db37aaaa9fa6a62468f9d3010ad364723319615c9455c9aacfe44`) — **Pending Bitcoin confirmation — submitted 2026-12-24 09:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25595350
- **GitHub:** https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25595350`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_weak-exchange-phase-separation-t-j-model`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_weak-exchange-phase-separation-t-j-model (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weak_exchange_t_j_model_v1.pdf` and `weak_exchange_t_j_model_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
