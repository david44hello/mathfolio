# Cryptographic Timestamp Proof — paper_three_commuting_maps_pointwise (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_three_commuting_maps_pointwise (v1)`
- **Proof Package Generated:** `2027-01-01 13:50:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f9e1deee0841a11ee67f014185a84025bfab830d40d54cf3904919922ce6e38a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 13:50:07 UTC** (signed by DigiCert, serial `0x72E35134F4DE6F3E2E83243BCAE4789F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 13:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `three_commuting_maps_pointwise_v1.pdf` | 973,028 | `db984af77365c8be7107f1f82046c0a2c799b1a7e370b665e51ddd9a70766106` |
| `three_commuting_maps_pointwise_v1.tex` | 327,453 | `29edc1e67af1e99df13b47880e2c4a2c79eae398a71b350be30b91d98dc2de9b` |
| `three_commuting_maps_pointwise_v1_source.zip` | 115,599 | `15df84d0009d09445a01b15315508e1ad87bdc68703ab9ded60b601befa85381` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f9e1deee0841a11ee67f014185a84025bfab830d40d54cf3904919922ce6e38a`) at **`2027-01-01 13:50:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `three_commuting_maps_pointwise_v1.pdf.tsr` certifies `three_commuting_maps_pointwise_v1.pdf` (SHA-256 `db984af77365c8be7107f1f82046c0a2c799b1a7e370b665e51ddd9a70766106`) at **`2027-01-01 13:50:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f9e1deee0841a11ee67f014185a84025bfab830d40d54cf3904919922ce6e38a`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `three_commuting_maps_pointwise_v1.pdf.ots` certifies `three_commuting_maps_pointwise_v1.pdf` (SHA-256 `db984af77365c8be7107f1f82046c0a2c799b1a7e370b665e51ddd9a70766106`) — **Pending Bitcoin confirmation — submitted 2027-01-01 13:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25867325
- **GitHub:** https://github.com/david44hello/paper_three_commuting_maps_pointwise/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25867325`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_three_commuting_maps_pointwise/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_three_commuting_maps_pointwise`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_three_commuting_maps_pointwise (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `three_commuting_maps_pointwise_v1.pdf` and `three_commuting_maps_pointwise_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
