# Cryptographic Timestamp Proof — paper_non_algebraic_peeling_ergodic_averages (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_non_algebraic_peeling_ergodic_averages (v2)`
- **Proof Package Generated:** `2027-01-02 00:41:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `098e6a97315f512c162bea3f9e3862735ccc8cff83a4f42992b2197db19c95c6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 00:41:06 UTC** (signed by DigiCert, serial `0x5F954308A7A91A2D54410BFEBE3DE612`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 00:41 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `non_algebraic_peeling_ergodic_averages_v2.pdf` | 1,102,807 | `4e4cd2829bae524ed6537ba745c3a04dddc3e46c3d1101253bf147c3437a8e4a` |
| `non_algebraic_peeling_ergodic_averages_v2.tex` | 328,191 | `12dc33bea9c608c1ee545cead8c76f7394acb614621a565f3309ad395f38731c` |
| `non_algebraic_peeling_ergodic_averages_v2_source.zip` | 94,634 | `c90c492ac7dd8fa16a6183fb54943070a91ca5054c0fabc690d631120035f871` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `098e6a97315f512c162bea3f9e3862735ccc8cff83a4f42992b2197db19c95c6`) at **`2027-01-02 00:41:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `non_algebraic_peeling_ergodic_averages_v2.pdf.tsr` certifies `non_algebraic_peeling_ergodic_averages_v2.pdf` (SHA-256 `4e4cd2829bae524ed6537ba745c3a04dddc3e46c3d1101253bf147c3437a8e4a`) at **`2027-01-02 00:41:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `098e6a97315f512c162bea3f9e3862735ccc8cff83a4f42992b2197db19c95c6`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `non_algebraic_peeling_ergodic_averages_v2.pdf.ots` certifies `non_algebraic_peeling_ergodic_averages_v2.pdf` (SHA-256 `4e4cd2829bae524ed6537ba745c3a04dddc3e46c3d1101253bf147c3437a8e4a`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:41 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25885042
- **GitHub:** https://github.com/david44hello/paper_non_algebraic_peeling_ergodic_averages/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25885042`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_non_algebraic_peeling_ergodic_averages/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_non_algebraic_peeling_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_non_algebraic_peeling_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `non_algebraic_peeling_ergodic_averages_v2.pdf` and `non_algebraic_peeling_ergodic_averages_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
