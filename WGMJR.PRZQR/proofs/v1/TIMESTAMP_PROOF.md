# Cryptographic Timestamp Proof — paper_parallel_box_ellipsoid_sections_slicing (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_parallel_box_ellipsoid_sections_slicing (v1)`
- **Proof Package Generated:** `2026-12-27 04:55:40 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `54766058befd77655b438574997d033adf1f375ef00dd35b4ac2e953930d68e1`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 04:55:20 UTC** (signed by DigiCert, serial `0xEF16888478312B246C0AB0772B42FA1F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 04:55 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `parallel_box_ellipsoid_sections_slicing_v1.pdf` | 484,648 | `b790e3833e2c63de4514359defe965c6678ca72873cc15d2329e0fe49ee944ce` |
| `parallel_box_ellipsoid_sections_slicing_v1.tex` | 82,877 | `aafb30f5c45d979b6e02735c075475036a3ab4248aef78578fc154e02ac93220` |
| `parallel_box_ellipsoid_sections_slicing_v1_source.zip` | 30,147 | `5d04f6dc4d0b200f0dfd030a5e03a600d5bb56a9f09933692d256db5ce0647ed` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `54766058befd77655b438574997d033adf1f375ef00dd35b4ac2e953930d68e1`) at **`2026-12-27 04:55:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `parallel_box_ellipsoid_sections_slicing_v1.pdf.tsr` certifies `parallel_box_ellipsoid_sections_slicing_v1.pdf` (SHA-256 `b790e3833e2c63de4514359defe965c6678ca72873cc15d2329e0fe49ee944ce`) at **`2026-12-27 04:55:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `54766058befd77655b438574997d033adf1f375ef00dd35b4ac2e953930d68e1`) — **Pending Bitcoin confirmation — submitted 2026-12-27 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `parallel_box_ellipsoid_sections_slicing_v1.pdf.ots` certifies `parallel_box_ellipsoid_sections_slicing_v1.pdf` (SHA-256 `b790e3833e2c63de4514359defe965c6678ca72873cc15d2329e0fe49ee944ce`) — **Pending Bitcoin confirmation — submitted 2026-12-27 04:55 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25675608
- **GitHub:** https://github.com/david44hello/paper_parallel_box_ellipsoid_sections_slicing/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25675608`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_parallel_box_ellipsoid_sections_slicing/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_parallel_box_ellipsoid_sections_slicing`): `unavailable` (Best-effort ping did not complete within 6s (URLError: <urlopen error [Errno -3] Temporary failure in name resolution>))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `parallel_box_ellipsoid_sections_slicing_v1.pdf` and `parallel_box_ellipsoid_sections_slicing_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
