# Cryptographic Timestamp Proof — paper_boltzmann_h_theorem_kac_particles (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_boltzmann_h_theorem_kac_particles (v1)`
- **Proof Package Generated:** `2026-12-31 04:59:20 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `390ae99a39a2b283062d75304e7b9b327ccaf2f0a1605d6bb19eba56784fffd6`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:59:14 UTC** (signed by DigiCert, serial `0x74D431888A1873B4A6572EB4DB54612C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:59 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `boltzmann_h_theorem_kac_particles_v1.pdf` | 999,639 | `376a1d64ed00866c66ded9cc40417b43a83247589cd2078cc87478ea568e6499` |
| `boltzmann_h_theorem_kac_particles_v1.tex` | 314,019 | `8b2135387a0c5d1809aa35e74148bc549c12934c4d270ff9064791542ecc5d35` |
| `boltzmann_h_theorem_kac_particles_v1_source.zip` | 89,939 | `2488170006e40be2bf7f8f1d92ce81b42ad2d791e026c25f1d937d57d0e7dfea` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `390ae99a39a2b283062d75304e7b9b327ccaf2f0a1605d6bb19eba56784fffd6`) at **`2026-12-31 04:59:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `boltzmann_h_theorem_kac_particles_v1.pdf.tsr` certifies `boltzmann_h_theorem_kac_particles_v1.pdf` (SHA-256 `376a1d64ed00866c66ded9cc40417b43a83247589cd2078cc87478ea568e6499`) at **`2026-12-31 04:59:14 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `390ae99a39a2b283062d75304e7b9b327ccaf2f0a1605d6bb19eba56784fffd6`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `boltzmann_h_theorem_kac_particles_v1.pdf.ots` certifies `boltzmann_h_theorem_kac_particles_v1.pdf` (SHA-256 `376a1d64ed00866c66ded9cc40417b43a83247589cd2078cc87478ea568e6499`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821128
- **GitHub:** https://github.com/david44hello/paper_boltzmann_h_theorem_kac_particles/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821128`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_boltzmann_h_theorem_kac_particles/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_boltzmann_h_theorem_kac_particles`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `boltzmann_h_theorem_kac_particles_v1.pdf` and `boltzmann_h_theorem_kac_particles_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
