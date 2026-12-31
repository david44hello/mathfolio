# Cryptographic Timestamp Proof — paper_moving_polynomial_phases_ergodic_averages (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_moving_polynomial_phases_ergodic_averages (v2)`
- **Proof Package Generated:** `2026-12-31 04:15:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `05186102abd4f090ec9e81d6a660afa9a57b639c47b3875f00b803c34f24e4d7`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:15:07 UTC** (signed by DigiCert, serial `0x838EB45E288F5BE2BAC8429CDA90751B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `moving_polynomial_phases_ergodic_averages_v2.pdf` | 2,102,345 | `ca99ab61b6b6c63044a37a84de6ff62fd1924951889df19089eda81f80a30310` |
| `moving_polynomial_phases_ergodic_averages_v2.tex` | 1,096,445 | `003510327309fa530228831ef679e48c02a08b30538ab1ee309291390efbcbc2` |
| `moving_polynomial_phases_ergodic_averages_v2_source.zip` | 361,555 | `35e2f65776b72bf9dc537a0a7a4907cd5e38b0c2f5a6b43f04889bbad32814c8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `05186102abd4f090ec9e81d6a660afa9a57b639c47b3875f00b803c34f24e4d7`) at **`2026-12-31 04:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `moving_polynomial_phases_ergodic_averages_v2.pdf.tsr` certifies `moving_polynomial_phases_ergodic_averages_v2.pdf` (SHA-256 `ca99ab61b6b6c63044a37a84de6ff62fd1924951889df19089eda81f80a30310`) at **`2026-12-31 04:15:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `05186102abd4f090ec9e81d6a660afa9a57b639c47b3875f00b803c34f24e4d7`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `moving_polynomial_phases_ergodic_averages_v2.pdf.ots` certifies `moving_polynomial_phases_ergodic_averages_v2.pdf` (SHA-256 `ca99ab61b6b6c63044a37a84de6ff62fd1924951889df19089eda81f80a30310`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821078
- **GitHub:** https://github.com/david44hello/paper_moving_polynomial_phases_ergodic_averages/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821078`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_moving_polynomial_phases_ergodic_averages/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_moving_polynomial_phases_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_moving_polynomial_phases_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `moving_polynomial_phases_ergodic_averages_v2.pdf` and `moving_polynomial_phases_ergodic_averages_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
