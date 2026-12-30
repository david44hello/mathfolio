# Cryptographic Timestamp Proof — paper_d4_first_shell_fourier_rigidity (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_d4_first_shell_fourier_rigidity (v2)`
- **Proof Package Generated:** `2026-12-30 09:25:40 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `166b9df67849846e400c7061fa4ac780b1255034c89bfc0a7b2b0a7b2eac3557`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 09:25:34 UTC** (signed by DigiCert, serial `0x05DD72B65AE12951695247F697A30BF8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 09:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `d4_first_shell_fourier_rigidity_v2.pdf` | 2,339,016 | `c01c77d8038c187d4d0366a4744358cdc1160839b7b4e14cfad5d5f295b54dce` |
| `d4_first_shell_fourier_rigidity_v2.tex` | 1,234,508 | `dc6235b6e160e2a44e204e3fa723b132e15d28f7c54e47707f6f22d9c400cbca` |
| `d4_first_shell_fourier_rigidity_v2_source.zip` | 405,730 | `7ef4ff3c7aee6da910a48255f8bae9545605bb4ab6e5badddf22882aa725c00f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `166b9df67849846e400c7061fa4ac780b1255034c89bfc0a7b2b0a7b2eac3557`) at **`2026-12-30 09:25:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `d4_first_shell_fourier_rigidity_v2.pdf.tsr` certifies `d4_first_shell_fourier_rigidity_v2.pdf` (SHA-256 `c01c77d8038c187d4d0366a4744358cdc1160839b7b4e14cfad5d5f295b54dce`) at **`2026-12-30 09:25:34 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `166b9df67849846e400c7061fa4ac780b1255034c89bfc0a7b2b0a7b2eac3557`) — **Pending Bitcoin confirmation — submitted 2026-12-30 09:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `d4_first_shell_fourier_rigidity_v2.pdf.ots` certifies `d4_first_shell_fourier_rigidity_v2.pdf` (SHA-256 `c01c77d8038c187d4d0366a4744358cdc1160839b7b4e14cfad5d5f295b54dce`) — **Pending Bitcoin confirmation — submitted 2026-12-30 09:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25780929
- **GitHub:** https://github.com/david44hello/paper_d4_first_shell_fourier_rigidity/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25780929`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_d4_first_shell_fourier_rigidity/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_d4_first_shell_fourier_rigidity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_d4_first_shell_fourier_rigidity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `d4_first_shell_fourier_rigidity_v2.pdf` and `d4_first_shell_fourier_rigidity_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
