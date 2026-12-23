# Cryptographic Timestamp Proof — paper_dynamical-lehmer-periodic-fields (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_dynamical-lehmer-periodic-fields (v2)`
- **Proof Package Generated:** `2026-12-23 16:31:45 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e5bfb92c3caf80dde4f3392254b5ee1475dc7ba983bd4726328c831237d28b25`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 16:31:44 UTC** (signed by DigiCert, serial `0xF9A3F7626340846FACCEA8AA8E037DAA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 16:31 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `dynamical_lehmer_periodic_fields_v2_frozen.pdf` | 534,650 | `30aa46e8de8214247c27276f455dcbd8fc0672a19cd645294536bb0b235f961e` |
| `dynamical_lehmer_periodic_fields_v2_source.zip` | 21,728 | `28d4a2453902755071682481be24f0b5c4cecc74eb2c12c668ccd9655653284f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e5bfb92c3caf80dde4f3392254b5ee1475dc7ba983bd4726328c831237d28b25`) at **`2026-12-23 16:31:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `dynamical_lehmer_periodic_fields_v2_frozen.pdf.tsr` certifies `dynamical_lehmer_periodic_fields_v2_frozen.pdf` (SHA-256 `30aa46e8de8214247c27276f455dcbd8fc0672a19cd645294536bb0b235f961e`) at **`2026-12-23 16:31:44 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e5bfb92c3caf80dde4f3392254b5ee1475dc7ba983bd4726328c831237d28b25`) — **Pending Bitcoin confirmation — submitted 2026-12-23 16:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `dynamical_lehmer_periodic_fields_v2_frozen.pdf.ots` certifies `dynamical_lehmer_periodic_fields_v2_frozen.pdf` (SHA-256 `30aa46e8de8214247c27276f455dcbd8fc0672a19cd645294536bb0b235f961e`) — **Pending Bitcoin confirmation — submitted 2026-12-23 16:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25572780
- **GitHub:** https://github.com/david44hello/paper_dynamical-lehmer-periodic-fields/tree/v2
- **Wayback Machine** (`https://zenodo.org/records/25572780`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_dynamical-lehmer-periodic-fields/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_dynamical-lehmer-periodic-fields`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_dynamical-lehmer-periodic-fields (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `dynamical_lehmer_periodic_fields_v2_frozen.pdf` and `dynamical_lehmer_periodic_fields_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
