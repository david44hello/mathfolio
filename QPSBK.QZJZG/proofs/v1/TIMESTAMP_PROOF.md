# Cryptographic Timestamp Proof — paper_spectral_tower_heights (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_spectral_tower_heights (v1)`
- **Proof Package Generated:** `2027-01-01 14:45:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9aee8e3280092729efcdda7373f874ea8c449a2c5da90fb09c08fad845bf4562`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 14:45:07 UTC** (signed by DigiCert, serial `0xC65EB3888C191DE5754243A7BF397802`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 14:45 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `spectral_tower_heights_v1.pdf` | 810,746 | `f7e6cbc349c69984af310d6642ba3a67c48d53945459b757159662b93f85b00e` |
| `spectral_tower_heights_v1.tex` | 286,144 | `e590bb925332210c366ae779f154370f298fac2867c97381df96b12d46addcb1` |
| `spectral_tower_heights_v1_source.zip` | 94,125 | `4a25b7a0e86fcf3a8a57b64eb34ea7dcb500eaf1a939967dc32eb27e0afbcf42` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9aee8e3280092729efcdda7373f874ea8c449a2c5da90fb09c08fad845bf4562`) at **`2027-01-01 14:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `spectral_tower_heights_v1.pdf.tsr` certifies `spectral_tower_heights_v1.pdf` (SHA-256 `f7e6cbc349c69984af310d6642ba3a67c48d53945459b757159662b93f85b00e`) at **`2027-01-01 14:45:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9aee8e3280092729efcdda7373f874ea8c449a2c5da90fb09c08fad845bf4562`) — **Pending Bitcoin confirmation — submitted 2027-01-01 14:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `spectral_tower_heights_v1.pdf.ots` certifies `spectral_tower_heights_v1.pdf` (SHA-256 `f7e6cbc349c69984af310d6642ba3a67c48d53945459b757159662b93f85b00e`) — **Pending Bitcoin confirmation — submitted 2027-01-01 14:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25867789
- **GitHub:** https://github.com/david44hello/paper_spectral_tower_heights/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25867789`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_spectral_tower_heights/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_spectral_tower_heights`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_spectral_tower_heights (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `spectral_tower_heights_v1.pdf` and `spectral_tower_heights_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
