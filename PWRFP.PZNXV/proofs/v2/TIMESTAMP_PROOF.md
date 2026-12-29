# Cryptographic Timestamp Proof — paper_nearly_uniform_cube_marginal (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_nearly_uniform_cube_marginal (v2)`
- **Proof Package Generated:** `2026-12-29 17:51:45 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `61448762ddbee57fa188ad688010eb1ae93e24cacf5db8092cf264cabf0e2b9f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 17:51:39 UTC** (signed by DigiCert, serial `0xA759F7B868FD51C2A8C05BD187ABD8F7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 17:51 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `nearly_uniform_cube_marginal_v2.pdf` | 544,837 | `dac7f1e41806d9448fc4c0974d790e0e652466b004ff7d60a567acc27461a85f` |
| `nearly_uniform_cube_marginal_v2.tex` | 103,220 | `76521fa1fe2a523a19927c1eb7315540e6fce0d6d563b8d2358ba8a7c605821a` |
| `nearly_uniform_cube_marginal_v2_source.zip` | 36,355 | `2257d1337c76896a880e6c836576ce287fe6746bcd56b323a00e47bc84a1e97f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `61448762ddbee57fa188ad688010eb1ae93e24cacf5db8092cf264cabf0e2b9f`) at **`2026-12-29 17:51:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `nearly_uniform_cube_marginal_v2.pdf.tsr` certifies `nearly_uniform_cube_marginal_v2.pdf` (SHA-256 `dac7f1e41806d9448fc4c0974d790e0e652466b004ff7d60a567acc27461a85f`) at **`2026-12-29 17:51:39 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `61448762ddbee57fa188ad688010eb1ae93e24cacf5db8092cf264cabf0e2b9f`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `nearly_uniform_cube_marginal_v2.pdf.ots` certifies `nearly_uniform_cube_marginal_v2.pdf` (SHA-256 `dac7f1e41806d9448fc4c0974d790e0e652466b004ff7d60a567acc27461a85f`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:51 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25763906
- **GitHub:** https://github.com/david44hello/paper_nearly_uniform_cube_marginal/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25763906`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_nearly_uniform_cube_marginal/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_nearly_uniform_cube_marginal`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_nearly_uniform_cube_marginal (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `nearly_uniform_cube_marginal_v2.pdf` and `nearly_uniform_cube_marginal_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
