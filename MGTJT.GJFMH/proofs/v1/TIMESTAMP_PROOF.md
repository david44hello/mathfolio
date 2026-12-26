# Cryptographic Timestamp Proof — paper_van_der_waals_finite_range (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_van_der_waals_finite_range (v1)`
- **Proof Package Generated:** `2026-12-26 11:25:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `50651462935ed5d5dc18ab2a182bc9a9466718287696e81da35b91bbed11d145`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 11:25:19 UTC** (signed by DigiCert, serial `0x9B606DB6A4C127860A98E5B42DC5C74E`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 11:25 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `van_der_waals_transition_finite_range_v1.pdf` | 478,235 | `7f9c4a9e61ad065f348ab7be4f70ed2a2b6535bc977acd44344d66aa9762ef18` |
| `van_der_waals_transition_finite_range_v1.tex` | 70,966 | `ef6cea42d1b027d4042788a408467a9b880bcdee0db13e8edd95219919adb4bb` |
| `van_der_waals_transition_finite_range_v1_source.zip` | 23,114 | `5bea6126daf2d470979788dfab6179dec94789cc8ccb1f1e71c3d18e29660d4a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `50651462935ed5d5dc18ab2a182bc9a9466718287696e81da35b91bbed11d145`) at **`2026-12-26 11:25:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `van_der_waals_transition_finite_range_v1.pdf.tsr` certifies `van_der_waals_transition_finite_range_v1.pdf` (SHA-256 `7f9c4a9e61ad065f348ab7be4f70ed2a2b6535bc977acd44344d66aa9762ef18`) at **`2026-12-26 11:25:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `50651462935ed5d5dc18ab2a182bc9a9466718287696e81da35b91bbed11d145`) — **Pending Bitcoin confirmation — submitted 2026-12-26 11:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `van_der_waals_transition_finite_range_v1.pdf.ots` certifies `van_der_waals_transition_finite_range_v1.pdf` (SHA-256 `7f9c4a9e61ad065f348ab7be4f70ed2a2b6535bc977acd44344d66aa9762ef18`) — **Pending Bitcoin confirmation — submitted 2026-12-26 11:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25654638
- **GitHub:** https://github.com/david44hello/paper_van_der_waals_finite_range/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25654638`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_van_der_waals_finite_range/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_van_der_waals_finite_range`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_van_der_waals_finite_range (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `van_der_waals_transition_finite_range_v1.pdf` and `van_der_waals_transition_finite_range_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
