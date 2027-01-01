# Cryptographic Timestamp Proof — paper_lacunary_spectral_peeling_tori (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_lacunary_spectral_peeling_tori (v1)`
- **Proof Package Generated:** `2027-01-01 15:10:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c13c8463223caae7b2b73dd40f082e8a398284ec875683e5f52e2bddbe125f42`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 15:10:06 UTC** (signed by DigiCert, serial `0xE07E2DB9579C093D120AB3ACF0057D74`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 15:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `lacunary_spectral_peeling_tori_v1.pdf` | 670,167 | `c9ea7b3521f3b42035f8869581ff5dc829de0a3f83d17127667fb4b5817d7838` |
| `lacunary_spectral_peeling_tori_v1.tex` | 121,025 | `55fd3ec46e0c1a915e8175a0f8fe74ebd033ffc2c8528a6eddacc944fdb73514` |
| `lacunary_spectral_peeling_tori_v1_source.zip` | 36,090 | `b4c22427304c7821bfd42a806206e17bf83241b89a4c0ce3e70feed2ef53fe25` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c13c8463223caae7b2b73dd40f082e8a398284ec875683e5f52e2bddbe125f42`) at **`2027-01-01 15:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `lacunary_spectral_peeling_tori_v1.pdf.tsr` certifies `lacunary_spectral_peeling_tori_v1.pdf` (SHA-256 `c9ea7b3521f3b42035f8869581ff5dc829de0a3f83d17127667fb4b5817d7838`) at **`2027-01-01 15:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c13c8463223caae7b2b73dd40f082e8a398284ec875683e5f52e2bddbe125f42`) — **Pending Bitcoin confirmation — submitted 2027-01-01 15:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `lacunary_spectral_peeling_tori_v1.pdf.ots` certifies `lacunary_spectral_peeling_tori_v1.pdf` (SHA-256 `c9ea7b3521f3b42035f8869581ff5dc829de0a3f83d17127667fb4b5817d7838`) — **Pending Bitcoin confirmation — submitted 2027-01-01 15:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25869239
- **GitHub:** https://github.com/david44hello/paper_lacunary_spectral_peeling_tori/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25869239`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_lacunary_spectral_peeling_tori/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_lacunary_spectral_peeling_tori`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_lacunary_spectral_peeling_tori (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `lacunary_spectral_peeling_tori_v1.pdf` and `lacunary_spectral_peeling_tori_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
