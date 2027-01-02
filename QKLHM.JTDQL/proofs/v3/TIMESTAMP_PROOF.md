# Cryptographic Timestamp Proof — paper_prime-square-progression-rigidity (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_prime-square-progression-rigidity (v3)`
- **Proof Package Generated:** `2027-01-02 00:38:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `825d867557d25b96e33e647137c16496c74f41687afd19a44445f2616dd655d2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 00:38:07 UTC** (signed by DigiCert, serial `0x082FB418E951044B141D5697E22F184B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 00:38 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `prime_square_progression_rigidity_v3.pdf` | 668,651 | `b404d646da7bde4067e715d8c68a0b2b38941fa2ca27a42f3182071235542536` |
| `prime_square_progression_rigidity_v3.tex` | 139,466 | `56a5a0628ff3230ff5ed236a65d674b10713ffeac0898a4a64c97b80f39c28ed` |
| `prime_square_progression_rigidity_v3_source.zip` | 45,990 | `758714de77a7238ad22fdbe0a202321f472dc3d1aa2bd483c9337d087c2d8555` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `825d867557d25b96e33e647137c16496c74f41687afd19a44445f2616dd655d2`) at **`2027-01-02 00:38:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `prime_square_progression_rigidity_v3.pdf.tsr` certifies `prime_square_progression_rigidity_v3.pdf` (SHA-256 `b404d646da7bde4067e715d8c68a0b2b38941fa2ca27a42f3182071235542536`) at **`2027-01-02 00:38:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `825d867557d25b96e33e647137c16496c74f41687afd19a44445f2616dd655d2`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:38 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `prime_square_progression_rigidity_v3.pdf.ots` certifies `prime_square_progression_rigidity_v3.pdf` (SHA-256 `b404d646da7bde4067e715d8c68a0b2b38941fa2ca27a42f3182071235542536`) — **Pending Bitcoin confirmation — submitted 2027-01-02 00:38 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25884782
- **GitHub:** https://github.com/david44hello/paper_prime-square-progression-rigidity/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25884782`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_prime-square-progression-rigidity/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_prime-square-progression-rigidity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_prime-square-progression-rigidity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `prime_square_progression_rigidity_v3.pdf` and `prime_square_progression_rigidity_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
