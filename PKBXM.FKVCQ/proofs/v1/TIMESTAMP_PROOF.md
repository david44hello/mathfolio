# Cryptographic Timestamp Proof — paper_critical_quartic_field_correlations (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_critical_quartic_field_correlations (v1)`
- **Proof Package Generated:** `2026-12-27 01:50:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a58f0063f886672a11d8a2f8f141e3c6add07871c0212d1b0e02d08f0e2382b2`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 01:50:19 UTC** (signed by DigiCert, serial `0xC6E33285C22D318C94AC651A14D3FA78`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 01:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `critical_quartic_field_correlations_v1.pdf` | 358,896 | `c0da4a39c5c60c0704dbd6e1600a82b67642e6358c5ea16e48a2e0076a29f759` |
| `critical_quartic_field_correlations_v1.tex` | 27,592 | `7ec598af2fae7e5e7d6107ba6b087baa58d718cbbf10cfc754fbb15e5c563420` |
| `critical_quartic_field_correlations_v1_source.zip` | 11,072 | `c627f2888c7b582d49b57d82e34cbecd6aefbbc9334223ea57cb0439f4c87d5f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a58f0063f886672a11d8a2f8f141e3c6add07871c0212d1b0e02d08f0e2382b2`) at **`2026-12-27 01:50:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `critical_quartic_field_correlations_v1.pdf.tsr` certifies `critical_quartic_field_correlations_v1.pdf` (SHA-256 `c0da4a39c5c60c0704dbd6e1600a82b67642e6358c5ea16e48a2e0076a29f759`) at **`2026-12-27 01:50:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a58f0063f886672a11d8a2f8f141e3c6add07871c0212d1b0e02d08f0e2382b2`) — **Pending Bitcoin confirmation — submitted 2026-12-27 01:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `critical_quartic_field_correlations_v1.pdf.ots` certifies `critical_quartic_field_correlations_v1.pdf` (SHA-256 `c0da4a39c5c60c0704dbd6e1600a82b67642e6358c5ea16e48a2e0076a29f759`) — **Pending Bitcoin confirmation — submitted 2026-12-27 01:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25672578
- **GitHub:** https://github.com/david44hello/paper_critical_quartic_field_correlations/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25672578`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_critical_quartic_field_correlations/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_critical_quartic_field_correlations`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_critical_quartic_field_correlations (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `critical_quartic_field_correlations_v1.pdf` and `critical_quartic_field_correlations_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
