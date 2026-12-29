# Cryptographic Timestamp Proof — paper_n_body_meromorphic_first_integrals (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_n_body_meromorphic_first_integrals (v1)`
- **Proof Package Generated:** `2026-12-29 06:40:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `556e91fda9a2318c9c03e1e7ed529c0fc29dfe4f5450ae7b950bde4fe92c77ec`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 06:40:25 UTC** (signed by DigiCert, serial `0x5DC55D26518316AE5FDE1310A9B094A8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 06:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `n_body_meromorphic_first_integrals_v1.pdf` | 445,948 | `1bf8a5360da2977926f5facdeb95b61880e63d8298386faf909b75d11e2b3a01` |
| `n_body_meromorphic_first_integrals_v1.tex` | 58,569 | `75b26dfd5fc84e410f9a19d7965fa01b9892236137585d7db28e684fa3a50918` |
| `n_body_meromorphic_first_integrals_v1_source.zip` | 22,194 | `057ebb731758cb1637c3f4d3c1a90e4615bce2b0913700dcf3165faabfdd839e` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `556e91fda9a2318c9c03e1e7ed529c0fc29dfe4f5450ae7b950bde4fe92c77ec`) at **`2026-12-29 06:40:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `n_body_meromorphic_first_integrals_v1.pdf.tsr` certifies `n_body_meromorphic_first_integrals_v1.pdf` (SHA-256 `1bf8a5360da2977926f5facdeb95b61880e63d8298386faf909b75d11e2b3a01`) at **`2026-12-29 06:40:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `556e91fda9a2318c9c03e1e7ed529c0fc29dfe4f5450ae7b950bde4fe92c77ec`) — **Pending Bitcoin confirmation — submitted 2026-12-29 06:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `n_body_meromorphic_first_integrals_v1.pdf.ots` certifies `n_body_meromorphic_first_integrals_v1.pdf` (SHA-256 `1bf8a5360da2977926f5facdeb95b61880e63d8298386faf909b75d11e2b3a01`) — **Pending Bitcoin confirmation — submitted 2026-12-29 06:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25741582
- **GitHub:** https://github.com/david44hello/paper_n_body_meromorphic_first_integrals/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25741582`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_n_body_meromorphic_first_integrals/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_n_body_meromorphic_first_integrals`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_n_body_meromorphic_first_integrals (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `n_body_meromorphic_first_integrals_v1.pdf` and `n_body_meromorphic_first_integrals_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
