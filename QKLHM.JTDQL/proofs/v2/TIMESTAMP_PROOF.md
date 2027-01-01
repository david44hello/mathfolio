# Cryptographic Timestamp Proof — paper_prime-square-progression-rigidity (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_prime-square-progression-rigidity (v2)`
- **Proof Package Generated:** `2027-01-01 13:30:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `371e3821c0f2286f881c4204aacd9ef3dd7c38f9069ced9520afb7ff9fe1ad22`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 13:30:07 UTC** (signed by DigiCert, serial `0x6018D1B75FF8A66149921B080A940041`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 13:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `prime_square_progression_rigidity_v2.pdf` | 571,354 | `3c22f62849ce91ff4e307f783369299e97b68e53216328b146780f67dc6cb489` |
| `prime_square_progression_rigidity_v2.tex` | 94,443 | `56512dbee6aff8fb1dd2fd9ee14931f4766ae0de48988169ecd78288c99b1d76` |
| `prime_square_progression_rigidity_v2_source.zip` | 30,565 | `931867a23646e6a049c2b2cd10b98ea35b30176f2813750c0cc3ba8b3b0254aa` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `371e3821c0f2286f881c4204aacd9ef3dd7c38f9069ced9520afb7ff9fe1ad22`) at **`2027-01-01 13:30:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `prime_square_progression_rigidity_v2.pdf.tsr` certifies `prime_square_progression_rigidity_v2.pdf` (SHA-256 `3c22f62849ce91ff4e307f783369299e97b68e53216328b146780f67dc6cb489`) at **`2027-01-01 13:30:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `371e3821c0f2286f881c4204aacd9ef3dd7c38f9069ced9520afb7ff9fe1ad22`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `prime_square_progression_rigidity_v2.pdf.ots` certifies `prime_square_progression_rigidity_v2.pdf` (SHA-256 `3c22f62849ce91ff4e307f783369299e97b68e53216328b146780f67dc6cb489`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25867438
- **GitHub:** https://github.com/david44hello/paper_prime-square-progression-rigidity/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25867438`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_prime-square-progression-rigidity/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_prime-square-progression-rigidity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_prime-square-progression-rigidity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `prime_square_progression_rigidity_v2.pdf` and `prime_square_progression_rigidity_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
