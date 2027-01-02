# Cryptographic Timestamp Proof — paper_modular_kms_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_modular_kms_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 10:45:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a7941de75871e80465bed5a3309313dc7b994467c3a23cc4ed78a053af8d836a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 10:45:07 UTC** (signed by DigiCert, serial `0x7D446A22C91B054640FDECC9C67EE597`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 10:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `modular_kms_peeling_v1.pdf` | 665,721 | `433a8218c0016fcc133a966c86acd6b7dc2f97adec1cfecea6d526564234da16` |
| `modular_kms_peeling_v1.tex` | 115,064 | `cbdd686d62673d9f113675a48b2214e7341fe8a1861886c802d101c20959d00f` |
| `modular_kms_peeling_v1_source.zip` | 34,794 | `25bd9f413396b233d1cb2070abb0770bd2b31da08904bc2daa16f1cdd73e1029` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a7941de75871e80465bed5a3309313dc7b994467c3a23cc4ed78a053af8d836a`) at **`2027-01-02 10:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `modular_kms_peeling_v1.pdf.tsr` certifies `modular_kms_peeling_v1.pdf` (SHA-256 `433a8218c0016fcc133a966c86acd6b7dc2f97adec1cfecea6d526564234da16`) at **`2027-01-02 10:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a7941de75871e80465bed5a3309313dc7b994467c3a23cc4ed78a053af8d836a`) — **Pending Bitcoin confirmation — submitted 2027-01-02 10:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `modular_kms_peeling_v1.pdf.ots` certifies `modular_kms_peeling_v1.pdf` (SHA-256 `433a8218c0016fcc133a966c86acd6b7dc2f97adec1cfecea6d526564234da16`) — **Pending Bitcoin confirmation — submitted 2027-01-02 10:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25894985
- **GitHub:** https://github.com/david44hello/paper_modular_kms_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25894985`): `http_404` (Best-effort ping returned HTTP 404 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_modular_kms_peeling/tree/v1`): `http_404` (Best-effort ping returned HTTP 404 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_modular_kms_peeling`): `unavailable` (Best-effort ping did not complete within 6s (URLError: <urlopen error _ssl.c:984: The handshake operation timed out>))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `modular_kms_peeling_v1.pdf` and `modular_kms_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
