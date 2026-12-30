# Cryptographic Timestamp Proof — paper_boltzmann_many_futures_one_end (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_boltzmann_many_futures_one_end (v1)`
- **Proof Package Generated:** `2026-12-30 15:35:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f0fa19abf590ce69991b625372c44d7cf9aca1dc3f72dedae817baf2a5f15ade`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 15:35:07 UTC** (signed by DigiCert, serial `0x70B6AA3BF1FE29881B64989C1598EDFA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 15:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `boltzmann_many_futures_one_end_v1.pdf` | 885,221 | `16b53dde3bb14cb21aaa72b2941a9819acd301cd458d998da23fa56c9f917b3c` |
| `boltzmann_many_futures_one_end_v1.tex` | 226,341 | `e7f1efcd7cb27843261a9339058dc41e5bfb48926c5e9eb79bccda126666f1ab` |
| `boltzmann_many_futures_one_end_v1_source.zip` | 68,508 | `2dc43d032c78637f12932eb458029d36aa45a5bac35b782d7abd5ba27f179908` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f0fa19abf590ce69991b625372c44d7cf9aca1dc3f72dedae817baf2a5f15ade`) at **`2026-12-30 15:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `boltzmann_many_futures_one_end_v1.pdf.tsr` certifies `boltzmann_many_futures_one_end_v1.pdf` (SHA-256 `16b53dde3bb14cb21aaa72b2941a9819acd301cd458d998da23fa56c9f917b3c`) at **`2026-12-30 15:35:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f0fa19abf590ce69991b625372c44d7cf9aca1dc3f72dedae817baf2a5f15ade`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `boltzmann_many_futures_one_end_v1.pdf.ots` certifies `boltzmann_many_futures_one_end_v1.pdf` (SHA-256 `16b53dde3bb14cb21aaa72b2941a9819acd301cd458d998da23fa56c9f917b3c`) — **Pending Bitcoin confirmation — submitted 2026-12-30 15:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25797213
- **GitHub:** https://github.com/david44hello/paper_boltzmann_many_futures_one_end/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25797213`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_boltzmann_many_futures_one_end/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_boltzmann_many_futures_one_end`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_boltzmann_many_futures_one_end (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `boltzmann_many_futures_one_end_v1.pdf` and `boltzmann_many_futures_one_end_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
