# Cryptographic Timestamp Proof — paper_subadditive_cocycle_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_subadditive_cocycle_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 09:35:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f653423d75ae42d86fc9ae4f782024b3786c8c7052155323a28df8227232c502`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 09:35:07 UTC** (signed by DigiCert, serial `0x1086A16459E152EFF7379F18874757E6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 09:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `subadditive_cocycle_peeling_v1.pdf` | 719,940 | `f07071c1cfdf0e44575918fcef9ca5694c547a136f18760c36fb84d002dcaa0d` |
| `subadditive_cocycle_peeling_v1.tex` | 120,762 | `9a9c56d4fa18ecfeab25fc3aa41d2b54fdf5f467f9f796312f5c81a4a5a991b1` |
| `subadditive_cocycle_peeling_v1_source.zip` | 37,852 | `76ab46f23bea7880a1ec7e935ae42832879741eadec4b097e665219043cab194` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f653423d75ae42d86fc9ae4f782024b3786c8c7052155323a28df8227232c502`) at **`2027-01-02 09:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `subadditive_cocycle_peeling_v1.pdf.tsr` certifies `subadditive_cocycle_peeling_v1.pdf` (SHA-256 `f07071c1cfdf0e44575918fcef9ca5694c547a136f18760c36fb84d002dcaa0d`) at **`2027-01-02 09:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f653423d75ae42d86fc9ae4f782024b3786c8c7052155323a28df8227232c502`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `subadditive_cocycle_peeling_v1.pdf.ots` certifies `subadditive_cocycle_peeling_v1.pdf` (SHA-256 `f07071c1cfdf0e44575918fcef9ca5694c547a136f18760c36fb84d002dcaa0d`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25893609
- **GitHub:** https://github.com/david44hello/paper_subadditive_cocycle_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25893609`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_subadditive_cocycle_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_subadditive_cocycle_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_subadditive_cocycle_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `subadditive_cocycle_peeling_v1.pdf` and `subadditive_cocycle_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
