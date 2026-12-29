# Cryptographic Timestamp Proof — paper_dipolar_quantum_fluid_laws (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_dipolar_quantum_fluid_laws (v1)`
- **Proof Package Generated:** `2026-12-29 17:47:02 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c209e26940e4cd0e31439780fdc95d499d8c892234011369577abaec464572cb`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 17:46:56 UTC** (signed by DigiCert, serial `0x633E96100D8795766370BC247BDFE5E8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 17:46 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `dipolar_quantum_fluid_laws_v1.pdf` | 1,024,725 | `7b26adf35cd4e53caa1cf2ceb759345f66d301dfdfa9b3bc90fb04314d0c1027` |
| `dipolar_quantum_fluid_laws_v1.tex` | 192,325 | `690765cb9fc4d2632b336e26d974b0a4d18e5bead49a3b3e4e77ac5beafeb58b` |
| `dipolar_quantum_fluid_laws_v1_source.zip` | 265,825 | `9cd9deb89fd97555283db3de383e9ebb12d39bf3dc291d897c9da5630c0bb4a4` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c209e26940e4cd0e31439780fdc95d499d8c892234011369577abaec464572cb`) at **`2026-12-29 17:46:56 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `dipolar_quantum_fluid_laws_v1.pdf.tsr` certifies `dipolar_quantum_fluid_laws_v1.pdf` (SHA-256 `7b26adf35cd4e53caa1cf2ceb759345f66d301dfdfa9b3bc90fb04314d0c1027`) at **`2026-12-29 17:46:56 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c209e26940e4cd0e31439780fdc95d499d8c892234011369577abaec464572cb`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:46 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `dipolar_quantum_fluid_laws_v1.pdf.ots` certifies `dipolar_quantum_fluid_laws_v1.pdf` (SHA-256 `7b26adf35cd4e53caa1cf2ceb759345f66d301dfdfa9b3bc90fb04314d0c1027`) — **Pending Bitcoin confirmation — submitted 2026-12-29 17:46 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25763138
- **GitHub:** https://github.com/david44hello/paper_dipolar_quantum_fluid_laws/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25763138`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_dipolar_quantum_fluid_laws/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_dipolar_quantum_fluid_laws`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_dipolar_quantum_fluid_laws (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `dipolar_quantum_fluid_laws_v1.pdf` and `dipolar_quantum_fluid_laws_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
