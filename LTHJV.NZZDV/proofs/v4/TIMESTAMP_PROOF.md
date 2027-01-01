# Cryptographic Timestamp Proof — paper_polya_initial_ranks_high_dimension (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polya_initial_ranks_high_dimension (v4)`
- **Proof Package Generated:** `2027-01-01 06:20:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `697a9c3be91d7ba9c9b822f98c424d1621bc8f46ee9db8d036af28ed7ccef782`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 06:20:06 UTC** (signed by DigiCert, serial `0x458883D41716FF880199020BE346F58B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 06:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polya_initial_ranks_high_dimension_v4.pdf` | 689,000 | `34b68f677fa91d627680ad2a1f1a86734fff0d408561bab9d5928b58cf73be10` |
| `polya_initial_ranks_high_dimension_v4.tex` | 116,467 | `aa5932902c58781718e62401b12a02a119ce5fef250e19ecc2ea9dbf36ce940c` |
| `polya_initial_ranks_high_dimension_v4_source.zip` | 156,995 | `6acb0fe10894c2e5a0379aafa8381a8b96aacf947906d54e8804b0ebb65e7e2d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `697a9c3be91d7ba9c9b822f98c424d1621bc8f46ee9db8d036af28ed7ccef782`) at **`2027-01-01 06:20:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polya_initial_ranks_high_dimension_v4.pdf.tsr` certifies `polya_initial_ranks_high_dimension_v4.pdf` (SHA-256 `34b68f677fa91d627680ad2a1f1a86734fff0d408561bab9d5928b58cf73be10`) at **`2027-01-01 06:20:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `697a9c3be91d7ba9c9b822f98c424d1621bc8f46ee9db8d036af28ed7ccef782`) — **Pending Bitcoin confirmation — submitted 2027-01-01 06:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polya_initial_ranks_high_dimension_v4.pdf.ots` certifies `polya_initial_ranks_high_dimension_v4.pdf` (SHA-256 `34b68f677fa91d627680ad2a1f1a86734fff0d408561bab9d5928b58cf73be10`) — **Pending Bitcoin confirmation — submitted 2027-01-01 06:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25859032
- **GitHub:** https://github.com/david44hello/paper_polya_initial_ranks_high_dimension/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25859032`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polya_initial_ranks_high_dimension/tree/v4`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_polya_initial_ranks_high_dimension`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polya_initial_ranks_high_dimension (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polya_initial_ranks_high_dimension_v4.pdf` and `polya_initial_ranks_high_dimension_v4.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
