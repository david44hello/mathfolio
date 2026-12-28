# Cryptographic Timestamp Proof — paper_eddy_currents_in_three_dimensions (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_eddy_currents_in_three_dimensions (v1)`
- **Proof Package Generated:** `2026-12-28 01:35:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d37406290775f0a37a85f3c5b9353ca4298e2129271d3f6bf157c0197ed7ebd6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 01:35:25 UTC** (signed by DigiCert, serial `0xCBFDCBD1875B91D8C0B81A8B6361913C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 01:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `eddy_currents_in_three_dimensions_v1.pdf` | 1,002,605 | `668fb74d6ec4ba9b9f2bce2e5521065ba2dee7219458652bee0534fedfb5bb12` |
| `eddy_currents_in_three_dimensions_v1.tex` | 198,640 | `e46d3e6c18e9e6bd7f4e3b21fb2b6bea603e2f624f614f88efc416a5d443f40d` |
| `eddy_currents_in_three_dimensions_v1_source.zip` | 215,955 | `98f006ebd50e3bcbcdb2b17bfe1372f7ca8856f47a97f47250a5ecc4e6c92d18` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d37406290775f0a37a85f3c5b9353ca4298e2129271d3f6bf157c0197ed7ebd6`) at **`2026-12-28 01:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `eddy_currents_in_three_dimensions_v1.pdf.tsr` certifies `eddy_currents_in_three_dimensions_v1.pdf` (SHA-256 `668fb74d6ec4ba9b9f2bce2e5521065ba2dee7219458652bee0534fedfb5bb12`) at **`2026-12-28 01:35:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d37406290775f0a37a85f3c5b9353ca4298e2129271d3f6bf157c0197ed7ebd6`) — **Pending Bitcoin confirmation — submitted 2026-12-28 01:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `eddy_currents_in_three_dimensions_v1.pdf.ots` certifies `eddy_currents_in_three_dimensions_v1.pdf` (SHA-256 `668fb74d6ec4ba9b9f2bce2e5521065ba2dee7219458652bee0534fedfb5bb12`) — **Pending Bitcoin confirmation — submitted 2026-12-28 01:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25701844
- **GitHub:** https://github.com/david44hello/paper_eddy_currents_in_three_dimensions/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25701844`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_eddy_currents_in_three_dimensions/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_eddy_currents_in_three_dimensions`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_eddy_currents_in_three_dimensions (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `eddy_currents_in_three_dimensions_v1.pdf` and `eddy_currents_in_three_dimensions_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
