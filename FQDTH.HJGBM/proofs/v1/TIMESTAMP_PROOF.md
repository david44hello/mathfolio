# Cryptographic Timestamp Proof — paper_exponential_box_peeling_solvable (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_exponential_box_peeling_solvable (v1)`
- **Proof Package Generated:** `2027-01-01 03:10:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b8e48255901954a09f290082a08bfb643c896ffcc9094b9f2f848cc20519a9ef`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 03:10:07 UTC** (signed by DigiCert, serial `0xFAA8C94BA5DDDA01D997E95483425413`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 03:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `exponential_box_peeling_solvable_v1.pdf` | 693,874 | `de210ee99a7b915854bf1938729b3a4f0eb65a1e2eb89138529cef7def914aab` |
| `exponential_box_peeling_solvable_v1.tex` | 122,710 | `140e013c1ac622ed60baccf5e0e61bac3e9a054455808916213b29462befda0a` |
| `exponential_box_peeling_solvable_v1_source.zip` | 37,947 | `dc417ba8cd0937b55414c664da810ffd70885f706a30282768cea4b72ed1bb8f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b8e48255901954a09f290082a08bfb643c896ffcc9094b9f2f848cc20519a9ef`) at **`2027-01-01 03:10:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `exponential_box_peeling_solvable_v1.pdf.tsr` certifies `exponential_box_peeling_solvable_v1.pdf` (SHA-256 `de210ee99a7b915854bf1938729b3a4f0eb65a1e2eb89138529cef7def914aab`) at **`2027-01-01 03:10:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b8e48255901954a09f290082a08bfb643c896ffcc9094b9f2f848cc20519a9ef`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `exponential_box_peeling_solvable_v1.pdf.ots` certifies `exponential_box_peeling_solvable_v1.pdf` (SHA-256 `de210ee99a7b915854bf1938729b3a4f0eb65a1e2eb89138529cef7def914aab`) — **Pending Bitcoin confirmation — submitted 2027-01-01 03:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25856655
- **GitHub:** https://github.com/david44hello/paper_exponential_box_peeling_solvable/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25856655`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_exponential_box_peeling_solvable/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_exponential_box_peeling_solvable`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_exponential_box_peeling_solvable (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `exponential_box_peeling_solvable_v1.pdf` and `exponential_box_peeling_solvable_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
