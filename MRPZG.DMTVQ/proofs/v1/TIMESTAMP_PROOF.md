# Cryptographic Timestamp Proof — paper_non_algebraic_peeling_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_non_algebraic_peeling_ergodic_averages (v1)`
- **Proof Package Generated:** `2027-01-01 08:30:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8654a4384670be2bf844e42f9e632934078cef03c3035f91de07b2557d0c0688`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 08:30:08 UTC** (signed by DigiCert, serial `0xE21C73C56624C446C0A9DEA89C7A17E3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 08:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `non_algebraic_peeling_ergodic_averages_v1.pdf` | 833,066 | `6b17ad8076ff11b9167d853687ca8f12b731734d200c18397240a40932c4e2f0` |
| `non_algebraic_peeling_ergodic_averages_v1.tex` | 198,268 | `218d259a347215dee375f904926a5d9c3f4a8b45f289b1573cb602eea1a60ded` |
| `non_algebraic_peeling_ergodic_averages_v1_source.zip` | 58,150 | `f45ea27831df35864aa3c45f161d56d94dedfff45212263df855f41932ce254d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8654a4384670be2bf844e42f9e632934078cef03c3035f91de07b2557d0c0688`) at **`2027-01-01 08:30:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `non_algebraic_peeling_ergodic_averages_v1.pdf.tsr` certifies `non_algebraic_peeling_ergodic_averages_v1.pdf` (SHA-256 `6b17ad8076ff11b9167d853687ca8f12b731734d200c18397240a40932c4e2f0`) at **`2027-01-01 08:30:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8654a4384670be2bf844e42f9e632934078cef03c3035f91de07b2557d0c0688`) — **Pending Bitcoin confirmation — submitted 2027-01-01 08:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `non_algebraic_peeling_ergodic_averages_v1.pdf.ots` certifies `non_algebraic_peeling_ergodic_averages_v1.pdf` (SHA-256 `6b17ad8076ff11b9167d853687ca8f12b731734d200c18397240a40932c4e2f0`) — **Pending Bitcoin confirmation — submitted 2027-01-01 08:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25861468
- **GitHub:** https://github.com/david44hello/paper_non_algebraic_peeling_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25861468`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_non_algebraic_peeling_ergodic_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_non_algebraic_peeling_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_non_algebraic_peeling_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `non_algebraic_peeling_ergodic_averages_v1.pdf` and `non_algebraic_peeling_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
