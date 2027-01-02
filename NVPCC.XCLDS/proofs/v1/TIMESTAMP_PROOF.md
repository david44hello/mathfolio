# Cryptographic Timestamp Proof — paper_quenched_random_subset_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_quenched_random_subset_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 08:03:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `89f3041521bd24a5d1a62ff780e1c423112c8562da4ae0f56fee22f2c4b22321`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 08:03:23 UTC** (signed by DigiCert, serial `0x6F4D78E6DCE56D44E02B62DBFBC43CF3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 08:03 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `quenched_random_subset_peeling_v1.pdf` | 718,821 | `fedcea84e900a06fe6ecd9ee34b53b4bffb15d7a4597417fccc46c9a895b27b9` |
| `quenched_random_subset_peeling_v1.tex` | 137,488 | `6d5e49555e94712107bb8aaffa49427ca66f6c460750d8a015976062b11a60d8` |
| `quenched_random_subset_peeling_v1_source.zip` | 40,854 | `9d69f8869088f9c5a0aba41c2d36098545b09590839d529d26e485e9f991cfc7` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `89f3041521bd24a5d1a62ff780e1c423112c8562da4ae0f56fee22f2c4b22321`) at **`2027-01-02 08:03:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `quenched_random_subset_peeling_v1.pdf.tsr` certifies `quenched_random_subset_peeling_v1.pdf` (SHA-256 `fedcea84e900a06fe6ecd9ee34b53b4bffb15d7a4597417fccc46c9a895b27b9`) at **`2027-01-02 08:03:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `89f3041521bd24a5d1a62ff780e1c423112c8562da4ae0f56fee22f2c4b22321`) — **Pending Bitcoin confirmation — submitted 2027-01-02 08:03 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `quenched_random_subset_peeling_v1.pdf.ots` certifies `quenched_random_subset_peeling_v1.pdf` (SHA-256 `fedcea84e900a06fe6ecd9ee34b53b4bffb15d7a4597417fccc46c9a895b27b9`) — **Pending Bitcoin confirmation — submitted 2027-01-02 08:03 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25889156
- **GitHub:** https://github.com/david44hello/paper_quenched_random_subset_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25889156`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_quenched_random_subset_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_quenched_random_subset_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_quenched_random_subset_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `quenched_random_subset_peeling_v1.pdf` and `quenched_random_subset_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
