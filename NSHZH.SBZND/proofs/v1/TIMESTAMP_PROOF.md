# Cryptographic Timestamp Proof — paper_polyhedral_billiards_weak_mixing (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polyhedral_billiards_weak_mixing (v1)`
- **Proof Package Generated:** `2026-12-25 22:05:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `46f9f88d5871cd26392535f9ec1fc52bb26b5b0928066246257fedb9bd73e7be`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 22:05:20 UTC** (signed by DigiCert, serial `0x7FA7FAE1A2FB27815EDD5088CE83F9C1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 22:05 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polyhedral_billiards_weak_mixing.pdf` | 780,006 | `a1da82ed088d3d35a79ecb18339ff5a79ab9507f0f6950d1dabb1f45a390b41d` |
| `polyhedral_billiards_weak_mixing.tex` | 196,789 | `548422740b301e35f0b2849be1f19ab732bc99e56b51c62697c47e94598fe9f2` |
| `polyhedral_billiards_weak_mixing_source.zip` | 56,380 | `8975e519fc4f93b0a719b66816c0b5697e07f3c4546204cb09a0e10f24150f38` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `46f9f88d5871cd26392535f9ec1fc52bb26b5b0928066246257fedb9bd73e7be`) at **`2026-12-25 22:05:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polyhedral_billiards_weak_mixing.pdf.tsr` certifies `polyhedral_billiards_weak_mixing.pdf` (SHA-256 `a1da82ed088d3d35a79ecb18339ff5a79ab9507f0f6950d1dabb1f45a390b41d`) at **`2026-12-25 22:05:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `46f9f88d5871cd26392535f9ec1fc52bb26b5b0928066246257fedb9bd73e7be`) — **Pending Bitcoin confirmation — submitted 2026-12-25 22:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polyhedral_billiards_weak_mixing.pdf.ots` certifies `polyhedral_billiards_weak_mixing.pdf` (SHA-256 `a1da82ed088d3d35a79ecb18339ff5a79ab9507f0f6950d1dabb1f45a390b41d`) — **Pending Bitcoin confirmation — submitted 2026-12-25 22:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25641714
- **GitHub:** https://github.com/david44hello/paper_polyhedral_billiards_weak_mixing/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25641714`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polyhedral_billiards_weak_mixing/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polyhedral_billiards_weak_mixing`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polyhedral_billiards_weak_mixing (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polyhedral_billiards_weak_mixing.pdf` and `polyhedral_billiards_weak_mixing.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
