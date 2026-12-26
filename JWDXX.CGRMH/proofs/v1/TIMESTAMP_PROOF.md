# Cryptographic Timestamp Proof — paper_planar-ising-mccoy-wu-airy-mass (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_planar-ising-mccoy-wu-airy-mass (v1)`
- **Proof Package Generated:** `2026-12-26 00:32:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cf926ba8bc2b82bebb170adff473ed01d44b25f027c1ded9821b9449d97dbdc0`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 00:32:23 UTC** (signed by DigiCert, serial `0x2849528C1631AE9BCDA17325C24DBFBD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 00:32 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `planar_ising_mccoy_wu_airy_mass.pdf` | 875,777 | `2b2ee4241947791685d1900121893b119b0d74f2c08c65fe49a8f3d6500b3bce` |
| `planar_ising_mccoy_wu_airy_mass.tex` | 200,669 | `c69216818db7eff464d1222de672f731ff66b1a0b9412e9d0dcd4a73aba647ba` |
| `planar_ising_mccoy_wu_airy_mass_source.zip` | 59,332 | `e624c1b7ac043ca4525f6d1239f407e69ee54c650c1fd2470883d4f54d9b89cd` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cf926ba8bc2b82bebb170adff473ed01d44b25f027c1ded9821b9449d97dbdc0`) at **`2026-12-26 00:32:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `planar_ising_mccoy_wu_airy_mass.pdf.tsr` certifies `planar_ising_mccoy_wu_airy_mass.pdf` (SHA-256 `2b2ee4241947791685d1900121893b119b0d74f2c08c65fe49a8f3d6500b3bce`) at **`2026-12-26 00:32:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cf926ba8bc2b82bebb170adff473ed01d44b25f027c1ded9821b9449d97dbdc0`) — **Pending Bitcoin confirmation — submitted 2026-12-26 00:32 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `planar_ising_mccoy_wu_airy_mass.pdf.ots` certifies `planar_ising_mccoy_wu_airy_mass.pdf` (SHA-256 `2b2ee4241947791685d1900121893b119b0d74f2c08c65fe49a8f3d6500b3bce`) — **Pending Bitcoin confirmation — submitted 2026-12-26 00:32 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25643382
- **GitHub:** https://github.com/david44hello/paper_planar-ising-mccoy-wu-airy-mass/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25643382`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_planar-ising-mccoy-wu-airy-mass/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_planar-ising-mccoy-wu-airy-mass`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_planar-ising-mccoy-wu-airy-mass (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `planar_ising_mccoy_wu_airy_mass.pdf` and `planar_ising_mccoy_wu_airy_mass.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
