# Cryptographic Timestamp Proof — paper_sharp_order_concentration_vertical_projections (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_sharp_order_concentration_vertical_projections (v1)`
- **Proof Package Generated:** `2026-12-27 02:05:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4a46556720204e627ab43fd896d5faa41bad989538ff339cce78e2e3e418f5a5`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 02:05:19 UTC** (signed by DigiCert, serial `0x36370ECBF69CD8A1830489537D9CCD05`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 02:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `sharp_order_concentration_vertical_projections_v1.pdf` | 386,719 | `8d508a705f9b0f7f2b2cc89956eb3db100dbf9efdfe88a23f652f08a04790f93` |
| `sharp_order_concentration_vertical_projections_v1.tex` | 32,608 | `ea559f5ddf167b77a55082b5e191d2b625333fa8045f5461492590457c2f82a0` |
| `sharp_order_concentration_vertical_projections_v1_source.zip` | 13,159 | `cc101411138f3f6286fabec1aa911117b021ffb527701600251c3bd297b4d2ae` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4a46556720204e627ab43fd896d5faa41bad989538ff339cce78e2e3e418f5a5`) at **`2026-12-27 02:05:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `sharp_order_concentration_vertical_projections_v1.pdf.tsr` certifies `sharp_order_concentration_vertical_projections_v1.pdf` (SHA-256 `8d508a705f9b0f7f2b2cc89956eb3db100dbf9efdfe88a23f652f08a04790f93`) at **`2026-12-27 02:05:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4a46556720204e627ab43fd896d5faa41bad989538ff339cce78e2e3e418f5a5`) — **Pending Bitcoin confirmation — submitted 2026-12-27 02:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `sharp_order_concentration_vertical_projections_v1.pdf.ots` certifies `sharp_order_concentration_vertical_projections_v1.pdf` (SHA-256 `8d508a705f9b0f7f2b2cc89956eb3db100dbf9efdfe88a23f652f08a04790f93`) — **Pending Bitcoin confirmation — submitted 2026-12-27 02:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25672791
- **GitHub:** https://github.com/david44hello/paper_sharp_order_concentration_vertical_projections/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25672791`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_sharp_order_concentration_vertical_projections/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_sharp_order_concentration_vertical_projections`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_sharp_order_concentration_vertical_projections (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `sharp_order_concentration_vertical_projections_v1.pdf` and `sharp_order_concentration_vertical_projections_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
