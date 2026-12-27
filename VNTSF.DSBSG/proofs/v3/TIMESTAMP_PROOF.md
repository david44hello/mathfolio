# Cryptographic Timestamp Proof — paper_zero_loss_local_smoothing_d3 (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_zero_loss_local_smoothing_d3 (v3)`
- **Proof Package Generated:** `2026-12-27 19:30:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e4fbdb670e20568764c64ddcd3c26b57cc17519fc610193a9912d43f4d575a8d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 19:30:25 UTC** (signed by DigiCert, serial `0x6A36F9489825C83746BC2B7BE93A49D2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 19:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `zero_loss_local_smoothing_d3_v3.pdf` | 912,067 | `52903024fceab661d5c6dc35cd55f072abe139e02b43f33ce451c4ae56658541` |
| `zero_loss_local_smoothing_d3_v3.tex` | 255,872 | `6c630fdb32745a92b1de54c70e2f6dae9d9f323966faf6e320f20d7c53957678` |
| `zero_loss_local_smoothing_d3_v3_source.zip` | 81,304 | `f7ddf651388b37ac6836cee825fb5c867586dfea9e2efc731affe156c766e8ee` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e4fbdb670e20568764c64ddcd3c26b57cc17519fc610193a9912d43f4d575a8d`) at **`2026-12-27 19:30:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `zero_loss_local_smoothing_d3_v3.pdf.tsr` certifies `zero_loss_local_smoothing_d3_v3.pdf` (SHA-256 `52903024fceab661d5c6dc35cd55f072abe139e02b43f33ce451c4ae56658541`) at **`2026-12-27 19:30:25 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e4fbdb670e20568764c64ddcd3c26b57cc17519fc610193a9912d43f4d575a8d`) — **Pending Bitcoin confirmation — submitted 2026-12-27 19:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `zero_loss_local_smoothing_d3_v3.pdf.ots` certifies `zero_loss_local_smoothing_d3_v3.pdf` (SHA-256 `52903024fceab661d5c6dc35cd55f072abe139e02b43f33ce451c4ae56658541`) — **Pending Bitcoin confirmation — submitted 2026-12-27 19:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25695791
- **GitHub:** https://github.com/david44hello/paper_zero_loss_local_smoothing_d3/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25695791`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_zero_loss_local_smoothing_d3/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_zero_loss_local_smoothing_d3`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_zero_loss_local_smoothing_d3 (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `zero_loss_local_smoothing_d3_v3.pdf` and `zero_loss_local_smoothing_d3_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
