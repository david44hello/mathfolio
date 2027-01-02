# Cryptographic Timestamp Proof — paper_chern_class_splitting_polynomial_dim (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_chern_class_splitting_polynomial_dim (v1)`
- **Proof Package Generated:** `2027-01-02 09:35:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `08c33a4db435a9b85e08690172b33ea97706308a5e4543ad00f81564f9a3d787`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 09:35:07 UTC** (signed by DigiCert, serial `0xDF5DF4A99A9935D9FB17653C346DFD1C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 09:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `weyl_frobenius_splitting_v1.pdf` | 650,453 | `04d0aadbf723d8ade30ed56ca1b86b8391a462e0dfec55623da2684f05507eb9` |
| `weyl_frobenius_splitting_v1.tex` | 90,995 | `0d6e4af0018b4584f1f147b4dd0d2a5348f42ce95b3d82d75fe41796cc18caf4` |
| `weyl_frobenius_splitting_v1_source.zip` | 28,767 | `57a14768dea5ac294f8e9cdf93a842a9b8dcbae9b98a25c6ee21360d5b79bc7d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `08c33a4db435a9b85e08690172b33ea97706308a5e4543ad00f81564f9a3d787`) at **`2027-01-02 09:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `weyl_frobenius_splitting_v1.pdf.tsr` certifies `weyl_frobenius_splitting_v1.pdf` (SHA-256 `04d0aadbf723d8ade30ed56ca1b86b8391a462e0dfec55623da2684f05507eb9`) at **`2027-01-02 09:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `08c33a4db435a9b85e08690172b33ea97706308a5e4543ad00f81564f9a3d787`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `weyl_frobenius_splitting_v1.pdf.ots` certifies `weyl_frobenius_splitting_v1.pdf` (SHA-256 `04d0aadbf723d8ade30ed56ca1b86b8391a462e0dfec55623da2684f05507eb9`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25893665
- **GitHub:** https://github.com/david44hello/paper_chern_class_splitting_polynomial_dim/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25893665`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_chern_class_splitting_polynomial_dim/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_chern_class_splitting_polynomial_dim`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_chern_class_splitting_polynomial_dim (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `weyl_frobenius_splitting_v1.pdf` and `weyl_frobenius_splitting_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
