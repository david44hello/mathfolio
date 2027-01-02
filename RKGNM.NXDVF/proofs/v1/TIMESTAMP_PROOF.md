# Cryptographic Timestamp Proof — paper_variational_martingale_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_variational_martingale_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 00:09:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `57d0fbc60636ea27db84c5ee26fe23eea75306cf8c68af19800ba19723b72371`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 00:09:07 UTC** (signed by DigiCert, serial `0xE95E968F7B2375593D5A81DEF70F0D7F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 00:09 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `variational_martingale_peeling_v1.pdf` | 657,230 | `33d59830e6ffadd3192a4d033bf510306982d0876bf7177bf0d09a6a592ce442` |
| `variational_martingale_peeling_v1.tex` | 96,746 | `b67589a0bf3a909bf50118da3c92574ee29c4fc73d2282e05c311d5d65b0b8dc` |
| `variational_martingale_peeling_v1_source.zip` | 30,999 | `32175f38e37d046dc4c47ed25a6b756c14498d19a12097de4f4fe53afd33bde6` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `57d0fbc60636ea27db84c5ee26fe23eea75306cf8c68af19800ba19723b72371`) at **`2027-01-02 00:09:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `variational_martingale_peeling_v1.pdf.tsr` certifies `variational_martingale_peeling_v1.pdf` (SHA-256 `33d59830e6ffadd3192a4d033bf510306982d0876bf7177bf0d09a6a592ce442`) at **`2027-01-02 00:09:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `57d0fbc60636ea27db84c5ee26fe23eea75306cf8c68af19800ba19723b72371`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:09 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `variational_martingale_peeling_v1.pdf.ots` certifies `variational_martingale_peeling_v1.pdf` (SHA-256 `33d59830e6ffadd3192a4d033bf510306982d0876bf7177bf0d09a6a592ce442`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:09 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25884416
- **GitHub:** https://github.com/david44hello/paper_variational_martingale_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25884416`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_variational_martingale_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_variational_martingale_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_variational_martingale_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `variational_martingale_peeling_v1.pdf` and `variational_martingale_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
