# Cryptographic Timestamp Proof — paper_carlsson_const_deg_large_p (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlsson_const_deg_large_p (v3)`
- **Proof Package Generated:** `2027-01-02 09:30:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `473b2c1c87cc5abc3e4944477c372d358f0f12325a0139b0fb30b6bc9b271628`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 09:30:07 UTC** (signed by DigiCert, serial `0x817625E6EC757209B5913CD3C7920B80`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 09:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlsson_const_deg_large_p_v3.pdf` | 1,082,190 | `f54098d1b0f08e6c06b257d478ae6301d9d6aae7442f30c9b0ed332457aa978a` |
| `carlsson_const_deg_large_p_v3.tex` | 297,355 | `0b9dac479319ed7ae45df8c122bbbfd5552e1b447fce39f775cbabbda8e2be26` |
| `carlsson_const_deg_large_p_v3_source.zip` | 82,546 | `fd2bd28f94126f33886118e08d50266ec68b9792031cf2896bf2ddc843ed3050` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `473b2c1c87cc5abc3e4944477c372d358f0f12325a0139b0fb30b6bc9b271628`) at **`2027-01-02 09:30:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlsson_const_deg_large_p_v3.pdf.tsr` certifies `carlsson_const_deg_large_p_v3.pdf` (SHA-256 `f54098d1b0f08e6c06b257d478ae6301d9d6aae7442f30c9b0ed332457aa978a`) at **`2027-01-02 09:30:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `473b2c1c87cc5abc3e4944477c372d358f0f12325a0139b0fb30b6bc9b271628`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlsson_const_deg_large_p_v3.pdf.ots` certifies `carlsson_const_deg_large_p_v3.pdf` (SHA-256 `f54098d1b0f08e6c06b257d478ae6301d9d6aae7442f30c9b0ed332457aa978a`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25893654
- **GitHub:** https://github.com/david44hello/paper_carlsson_const_deg_large_p/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25893654`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlsson_const_deg_large_p/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlsson_const_deg_large_p`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_carlsson_const_deg_large_p (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlsson_const_deg_large_p_v3.pdf` and `carlsson_const_deg_large_p_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
