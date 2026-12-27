# Cryptographic Timestamp Proof — paper_navier_stokes_double_exponential (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_navier_stokes_double_exponential (v1)`
- **Proof Package Generated:** `2026-12-27 04:50:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6c95dd3ed94e6769eaad976f7d96db375d156e4a0b9fc63cd7df1b011c0902ee`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 04:50:20 UTC** (signed by DigiCert, serial `0x2D9CD98937727548344390A22276F47A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 04:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `navier_stokes_double_exponential_v1.pdf` | 537,958 | `6aa89c4530c5d440ddbc99df0c260e862fd04f2971b30a19077e6046104ec4d7` |
| `navier_stokes_double_exponential_v1.tex` | 77,831 | `fc5f6574454550fea9124c40c4b4e94703b115b820e9b89a700d5053fcf47cdf` |
| `navier_stokes_double_exponential_v1_source.zip` | 27,985 | `d65cbb3f14a30856a1538d82580bc06ad0b2315f135f38dffbd8d426038c3aff` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6c95dd3ed94e6769eaad976f7d96db375d156e4a0b9fc63cd7df1b011c0902ee`) at **`2026-12-27 04:50:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `navier_stokes_double_exponential_v1.pdf.tsr` certifies `navier_stokes_double_exponential_v1.pdf` (SHA-256 `6aa89c4530c5d440ddbc99df0c260e862fd04f2971b30a19077e6046104ec4d7`) at **`2026-12-27 04:50:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6c95dd3ed94e6769eaad976f7d96db375d156e4a0b9fc63cd7df1b011c0902ee`) — **Pending Bitcoin confirmation — submitted 2026-12-27 04:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `navier_stokes_double_exponential_v1.pdf.ots` certifies `navier_stokes_double_exponential_v1.pdf` (SHA-256 `6aa89c4530c5d440ddbc99df0c260e862fd04f2971b30a19077e6046104ec4d7`) — **Pending Bitcoin confirmation — submitted 2026-12-27 04:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25675591
- **GitHub:** https://github.com/david44hello/paper_navier_stokes_double_exponential/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25675591`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_navier_stokes_double_exponential/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_navier_stokes_double_exponential`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_navier_stokes_double_exponential (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `navier_stokes_double_exponential_v1.pdf` and `navier_stokes_double_exponential_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
