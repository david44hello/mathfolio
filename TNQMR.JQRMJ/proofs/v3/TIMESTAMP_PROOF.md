# Cryptographic Timestamp Proof — paper_protein-epistasis-duality (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_protein-epistasis-duality (v3)`
- **Proof Package Generated:** `2026-12-28 01:23:55 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `70b6da7f116f2689f1105122f6f6c16489f777d178653257d48664184571e485`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 01:23:49 UTC** (signed by DigiCert, serial `0x3BABD971219F054087A17E26D9DC4163`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 01:23 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `protein_epistasis_duality_v3.pdf` | 870,368 | `4ac4150a17c2c1b4ab862e04e48b4e0ef54a1fcff56cb51cb4a6771488764b6d` |
| `protein_epistasis_duality_v3.tex` | 109,199 | `e29d1911225b9adcff1887a66c717ddf16d11540983138ac1e7730a0e7c90e4f` |
| `protein_epistasis_duality_v3_source.zip` | 193,123 | `11f06a87e98a4b83a5fa0b60730b2997f34656df7488ad77ca479b8d4a965932` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `70b6da7f116f2689f1105122f6f6c16489f777d178653257d48664184571e485`) at **`2026-12-28 01:23:49 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `protein_epistasis_duality_v3.pdf.tsr` certifies `protein_epistasis_duality_v3.pdf` (SHA-256 `4ac4150a17c2c1b4ab862e04e48b4e0ef54a1fcff56cb51cb4a6771488764b6d`) at **`2026-12-28 01:23:49 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `70b6da7f116f2689f1105122f6f6c16489f777d178653257d48664184571e485`) — **Pending Bitcoin confirmation — submitted 2026-12-28 01:23 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `protein_epistasis_duality_v3.pdf.ots` certifies `protein_epistasis_duality_v3.pdf` (SHA-256 `4ac4150a17c2c1b4ab862e04e48b4e0ef54a1fcff56cb51cb4a6771488764b6d`) — **Pending Bitcoin confirmation — submitted 2026-12-28 01:23 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25701523
- **GitHub:** https://github.com/david44hello/paper_protein-epistasis-duality/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25701523`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_protein-epistasis-duality/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_protein-epistasis-duality`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_protein-epistasis-duality (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `protein_epistasis_duality_v3.pdf` and `protein_epistasis_duality_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
