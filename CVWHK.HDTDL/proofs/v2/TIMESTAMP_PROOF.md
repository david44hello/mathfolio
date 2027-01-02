# Cryptographic Timestamp Proof — paper_chern_class_splitting_polynomial_dim (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_chern_class_splitting_polynomial_dim (v2)`
- **Proof Package Generated:** `2027-01-02 10:15:36 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6353d5218ad790be1de6dcf950ef7df6f499f59b0a96fc09fb62977690c1decc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 10:15:16 UTC** (signed by DigiCert, serial `0xE73878A594B9AF76D1D068440316F4CC`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 10:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weyl_frobenius_splitting_v2.pdf` | 775,844 | `aaed1aa487d327d78e52e8c52ed88a5071759651214e8d81c66327a54d6eea51` |
| `weyl_frobenius_splitting_v2.tex` | 149,352 | `fcb5b1bcf0e94f4f673385cfd9e6811a1eabe850c74b494a66c418d02719f6ec` |
| `weyl_frobenius_splitting_v2_source.zip` | 45,200 | `f3ee04ca49ffc666ced3f6a342bf4e3ab2a50ccb474545162cfd8671d76a3811` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6353d5218ad790be1de6dcf950ef7df6f499f59b0a96fc09fb62977690c1decc`) at **`2027-01-02 10:15:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weyl_frobenius_splitting_v2.pdf.tsr` certifies `weyl_frobenius_splitting_v2.pdf` (SHA-256 `aaed1aa487d327d78e52e8c52ed88a5071759651214e8d81c66327a54d6eea51`) at **`2027-01-02 10:15:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6353d5218ad790be1de6dcf950ef7df6f499f59b0a96fc09fb62977690c1decc`) — **Pending Bitcoin confirmation — submitted 2027-01-02 10:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `weyl_frobenius_splitting_v2.pdf.ots` certifies `weyl_frobenius_splitting_v2.pdf` (SHA-256 `aaed1aa487d327d78e52e8c52ed88a5071759651214e8d81c66327a54d6eea51`) — **Pending Bitcoin confirmation — submitted 2027-01-02 10:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25894521
- **GitHub:** https://github.com/david44hello/paper_chern_class_splitting_polynomial_dim/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25894521`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_chern_class_splitting_polynomial_dim/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_chern_class_splitting_polynomial_dim`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_chern_class_splitting_polynomial_dim (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weyl_frobenius_splitting_v2.pdf` and `weyl_frobenius_splitting_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
