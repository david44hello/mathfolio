# Cryptographic Timestamp Proof — paper_hard_sphere_boltzmann_relaxation (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_sphere_boltzmann_relaxation (v2)`
- **Proof Package Generated:** `2026-12-29 22:50:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7740d0239854bdbd4944af9b3514fb408631364ec1cb5b3fdf830060597452b3`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 22:50:31 UTC** (signed by DigiCert, serial `0x088872BDF050E33438320DC45828E508`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 22:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hard_sphere_boltzmann_relaxation_v2.pdf` | 653,886 | `1ff1aa62f1aeef6840423d6de025af838b75d6bedaa4960b4ac505f79d815c34` |
| `hard_sphere_boltzmann_relaxation_v2.tex` | 139,674 | `66c854ba71acf05e50e1a567510fa9a42d230c01322d53c56fa1a84626b2e5b4` |
| `hard_sphere_boltzmann_relaxation_v2_source.zip` | 44,618 | `c8cab48e6191feac3b2b2fc0a00b943e391e9ff60c737939c07b61348b3363a2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7740d0239854bdbd4944af9b3514fb408631364ec1cb5b3fdf830060597452b3`) at **`2026-12-29 22:50:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hard_sphere_boltzmann_relaxation_v2.pdf.tsr` certifies `hard_sphere_boltzmann_relaxation_v2.pdf` (SHA-256 `1ff1aa62f1aeef6840423d6de025af838b75d6bedaa4960b4ac505f79d815c34`) at **`2026-12-29 22:50:31 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7740d0239854bdbd4944af9b3514fb408631364ec1cb5b3fdf830060597452b3`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hard_sphere_boltzmann_relaxation_v2.pdf.ots` certifies `hard_sphere_boltzmann_relaxation_v2.pdf` (SHA-256 `1ff1aa62f1aeef6840423d6de025af838b75d6bedaa4960b4ac505f79d815c34`) — **Pending Bitcoin confirmation — submitted 2026-12-29 22:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25771235
- **GitHub:** https://github.com/david44hello/paper_hard_sphere_boltzmann_relaxation/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25771235`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_sphere_boltzmann_relaxation/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_sphere_boltzmann_relaxation`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_sphere_boltzmann_relaxation (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hard_sphere_boltzmann_relaxation_v2.pdf` and `hard_sphere_boltzmann_relaxation_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
