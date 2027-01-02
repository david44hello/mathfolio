# Cryptographic Timestamp Proof — paper_billiard_approach_rates (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_billiard_approach_rates (v1)`
- **Proof Package Generated:** `2027-01-02 02:49:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e2f42db4d281f23e7043dc84f1e1c5533bd189b3737f9fb697c108b36df3307e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 02:49:07 UTC** (signed by DigiCert, serial `0x9A83F852732B4CDD721C17B07EFB9256`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 02:49 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `billiard_approach_rates_v1.pdf` | 692,134 | `5fbf5f3950bd39c1dd9a32898571c4b8b89b989e4842a193fdd0eab2aeb0e7c4` |
| `billiard_approach_rates_v1.tex` | 199,637 | `ec0d81dfdf87996d85b1316441fa78ce6c26c6c7ad2e0285440fa143a528da6a` |
| `billiard_approach_rates_v1_source.zip` | 65,901 | `adcab2b7cd777029582be7f3b8b52efa31bd2bd27831dbb942f20923d45bc7eb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e2f42db4d281f23e7043dc84f1e1c5533bd189b3737f9fb697c108b36df3307e`) at **`2027-01-02 02:49:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `billiard_approach_rates_v1.pdf.tsr` certifies `billiard_approach_rates_v1.pdf` (SHA-256 `5fbf5f3950bd39c1dd9a32898571c4b8b89b989e4842a193fdd0eab2aeb0e7c4`) at **`2027-01-02 02:49:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e2f42db4d281f23e7043dc84f1e1c5533bd189b3737f9fb697c108b36df3307e`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:49 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `billiard_approach_rates_v1.pdf.ots` certifies `billiard_approach_rates_v1.pdf` (SHA-256 `5fbf5f3950bd39c1dd9a32898571c4b8b89b989e4842a193fdd0eab2aeb0e7c4`) — **Pending Bitcoin confirmation — submitted 2027-01-02 02:49 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886689
- **GitHub:** https://github.com/david44hello/paper_billiard_approach_rates/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886689`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_billiard_approach_rates/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_billiard_approach_rates`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_billiard_approach_rates (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `billiard_approach_rates_v1.pdf` and `billiard_approach_rates_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
