# Cryptographic Timestamp Proof — paper_chern_class_splitting_polynomial_dim (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_chern_class_splitting_polynomial_dim (v3)`
- **Proof Package Generated:** `2027-01-02 12:30:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6fa9c36d685ced4ed471478d3e99796ec30f4182471f3ae5f386b78ae1ee359f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 12:30:07 UTC** (signed by DigiCert, serial `0x715036893F63729E3B6414E76C702D55`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 12:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weyl_frobenius_splitting_v3.pdf` | 978,707 | `67943d4c3f81c999ef369015fc762ac10b3178930f0cb3b50427abdac28cec93` |
| `weyl_frobenius_splitting_v3.tex` | 237,563 | `2f08d380571e085b01346efbeeac2140229d6f280417ae2600e669a3b55c7f01` |
| `weyl_frobenius_splitting_v3_source.zip` | 68,697 | `2887ac7abce1a1f098deebee8cdcac44dcc00a995e9d6aec17b534855b791bf2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6fa9c36d685ced4ed471478d3e99796ec30f4182471f3ae5f386b78ae1ee359f`) at **`2027-01-02 12:30:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weyl_frobenius_splitting_v3.pdf.tsr` certifies `weyl_frobenius_splitting_v3.pdf` (SHA-256 `67943d4c3f81c999ef369015fc762ac10b3178930f0cb3b50427abdac28cec93`) at **`2027-01-02 12:30:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6fa9c36d685ced4ed471478d3e99796ec30f4182471f3ae5f386b78ae1ee359f`) — **Pending Bitcoin confirmation — submitted 2027-01-02 12:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `weyl_frobenius_splitting_v3.pdf.ots` certifies `weyl_frobenius_splitting_v3.pdf` (SHA-256 `67943d4c3f81c999ef369015fc762ac10b3178930f0cb3b50427abdac28cec93`) — **Pending Bitcoin confirmation — submitted 2027-01-02 12:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25897357
- **GitHub:** https://github.com/david44hello/paper_chern_class_splitting_polynomial_dim/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25897357`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_chern_class_splitting_polynomial_dim/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_chern_class_splitting_polynomial_dim`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_chern_class_splitting_polynomial_dim (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weyl_frobenius_splitting_v3.pdf` and `weyl_frobenius_splitting_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
