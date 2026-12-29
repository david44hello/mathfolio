# Cryptographic Timestamp Proof — paper_hadwiger_illumination_chromatic_number (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hadwiger_illumination_chromatic_number (v1)`
- **Proof Package Generated:** `2026-12-29 17:50:37 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `48c227c172f1ddad0056cfff8465ac56e4e36269444e21961e489b4c0aac33ee`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 17:50:31 UTC** (signed by DigiCert, serial `0xCDC6458A5A0C74CAEC04882AA550DAF1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 17:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hadwiger_illumination_chromatic_number_v1.pdf` | 1,032,402 | `13a25cb493574c7795878a43632c32b5df4cd49cc660c61b28aa7077189d60fb` |
| `hadwiger_illumination_chromatic_number_v1.tex` | 342,288 | `c1f86405e9e577810a80d250bda84f014b6925ff7b7b44d4fe978dbbfa8844ff` |
| `hadwiger_illumination_chromatic_number_v1_source.zip` | 112,779 | `2a52ed52199384ac96de3bee4a920e67d70afc72a50d261de8f84d65ce2cbaec` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `48c227c172f1ddad0056cfff8465ac56e4e36269444e21961e489b4c0aac33ee`) at **`2026-12-29 17:50:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hadwiger_illumination_chromatic_number_v1.pdf.tsr` certifies `hadwiger_illumination_chromatic_number_v1.pdf` (SHA-256 `13a25cb493574c7795878a43632c32b5df4cd49cc660c61b28aa7077189d60fb`) at **`2026-12-29 17:50:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `48c227c172f1ddad0056cfff8465ac56e4e36269444e21961e489b4c0aac33ee`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hadwiger_illumination_chromatic_number_v1.pdf.ots` certifies `hadwiger_illumination_chromatic_number_v1.pdf` (SHA-256 `13a25cb493574c7795878a43632c32b5df4cd49cc660c61b28aa7077189d60fb`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25763964
- **GitHub:** https://github.com/david44hello/paper_hadwiger_illumination_chromatic_number/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25763964`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hadwiger_illumination_chromatic_number/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hadwiger_illumination_chromatic_number`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hadwiger_illumination_chromatic_number (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hadwiger_illumination_chromatic_number_v1.pdf` and `hadwiger_illumination_chromatic_number_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
