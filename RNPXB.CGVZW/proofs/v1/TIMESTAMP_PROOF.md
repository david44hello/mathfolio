# Cryptographic Timestamp Proof — paper_ordered_phases_quartic_field (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ordered_phases_quartic_field (v1)`
- **Proof Package Generated:** `2026-12-27 07:00:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a127f3f042959ddfd1245cce0b2b4dbe5653d77750a15e2bcb04f85827a0b398`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 07:00:23 UTC** (signed by DigiCert, serial `0x51E18443B89C0082C11CD7B761D92E93`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 07:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ordered_phases_quartic_field_v1.pdf` | 759,607 | `b9dccc7d952c48c8e4930813ddef88b7e6905365794da510ebc37b14afd29bce` |
| `ordered_phases_quartic_field_v1.tex` | 230,057 | `1fdfc880034b8faba0a4047314a7974fd73c929e19ad3c09e3a7b2e2f51001f8` |
| `ordered_phases_quartic_field_v1_source.zip` | 80,822 | `e67fbddce114fd98dc0da6e76f002923fe6a7ebf8725ec3896ca639f8cdb9e34` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a127f3f042959ddfd1245cce0b2b4dbe5653d77750a15e2bcb04f85827a0b398`) at **`2026-12-27 07:00:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ordered_phases_quartic_field_v1.pdf.tsr` certifies `ordered_phases_quartic_field_v1.pdf` (SHA-256 `b9dccc7d952c48c8e4930813ddef88b7e6905365794da510ebc37b14afd29bce`) at **`2026-12-27 07:00:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a127f3f042959ddfd1245cce0b2b4dbe5653d77750a15e2bcb04f85827a0b398`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ordered_phases_quartic_field_v1.pdf.ots` certifies `ordered_phases_quartic_field_v1.pdf` (SHA-256 `b9dccc7d952c48c8e4930813ddef88b7e6905365794da510ebc37b14afd29bce`) — **Pending Bitcoin confirmation — submitted 2026-12-27 07:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25677890
- **GitHub:** https://github.com/david44hello/paper_ordered_phases_quartic_field/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25677890`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_ordered_phases_quartic_field/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_ordered_phases_quartic_field`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_ordered_phases_quartic_field (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ordered_phases_quartic_field_v1.pdf` and `ordered_phases_quartic_field_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
