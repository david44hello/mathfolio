# Cryptographic Timestamp Proof — paper_van_der_waals_finite_range (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_van_der_waals_finite_range (v3)`
- **Proof Package Generated:** `2026-12-27 10:40:34 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `1568275319acafb03427ee06f5ebd44ded5f15afcd9228f2bea3b081c9dcd739`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 10:40:28 UTC** (signed by DigiCert, serial `0xCA6FF399FD503952805BE7C8DCF3AF74`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 10:40 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `van_der_waals_transition_finite_range_v3.pdf` | 734,193 | `aaaa0a057a0259396c4de24c484ea1d7d71b9d7fd1fb7bad09becec0ba3c5ed2` |
| `van_der_waals_transition_finite_range_v3.tex` | 83,786 | `c5660520a62d5d7b05a59d71a8659b9794ecefd36d5d055ce0527cd8e2b4fd51` |
| `van_der_waals_transition_finite_range_v3_source.zip` | 193,169 | `c2279aec0530b075e64b8e9a1bf5696ca28e6e32c54af7b7f3f83d35a5a6babe` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `1568275319acafb03427ee06f5ebd44ded5f15afcd9228f2bea3b081c9dcd739`) at **`2026-12-27 10:40:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `van_der_waals_transition_finite_range_v3.pdf.tsr` certifies `van_der_waals_transition_finite_range_v3.pdf` (SHA-256 `aaaa0a057a0259396c4de24c484ea1d7d71b9d7fd1fb7bad09becec0ba3c5ed2`) at **`2026-12-27 10:40:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `1568275319acafb03427ee06f5ebd44ded5f15afcd9228f2bea3b081c9dcd739`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `van_der_waals_transition_finite_range_v3.pdf.ots` certifies `van_der_waals_transition_finite_range_v3.pdf` (SHA-256 `aaaa0a057a0259396c4de24c484ea1d7d71b9d7fd1fb7bad09becec0ba3c5ed2`) — **Pending Bitcoin confirmation — submitted 2026-12-27 10:40 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25683335
- **GitHub:** https://github.com/david44hello/paper_van_der_waals_finite_range/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25683335`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_van_der_waals_finite_range/tree/v3`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_van_der_waals_finite_range`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_van_der_waals_finite_range (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `van_der_waals_transition_finite_range_v3.pdf` and `van_der_waals_transition_finite_range_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
