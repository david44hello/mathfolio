# Cryptographic Timestamp Proof — paper_continuum-ising-phi4-analytic-mass (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_continuum-ising-phi4-analytic-mass (v2)`
- **Proof Package Generated:** `2026-12-26 23:30:23 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `176cbacaebb93d0fff59a29738836eb3bf38cc1e11b9c7c794e38221b1f6eecf`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 23:30:21 UTC** (signed by DigiCert, serial `0xB9F1E237827745971C5F1AF7CC0CF91A`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 23:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `continuum_ising_phi4_analytic_mass_v2.pdf` | 601,292 | `b0dca411730013bf7405944dcdf71d6b96216c45efbe08908c891bd83c782c43` |
| `continuum_ising_phi4_analytic_mass_v2.tex` | 107,863 | `38049d49d5438094b83e29c5250b5cb416ccd7ab256b1c1e90e6bbbe33b2e518` |
| `continuum_ising_phi4_analytic_mass_v2_source.zip` | 33,098 | `cefc95c7723c5d86ec88b80a2adba79f68598c3a048c60a214ff875517c8bdba` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `176cbacaebb93d0fff59a29738836eb3bf38cc1e11b9c7c794e38221b1f6eecf`) at **`2026-12-26 23:30:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `continuum_ising_phi4_analytic_mass_v2.pdf.tsr` certifies `continuum_ising_phi4_analytic_mass_v2.pdf` (SHA-256 `b0dca411730013bf7405944dcdf71d6b96216c45efbe08908c891bd83c782c43`) at **`2026-12-26 23:30:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `176cbacaebb93d0fff59a29738836eb3bf38cc1e11b9c7c794e38221b1f6eecf`) — **Pending Bitcoin confirmation — submitted 2026-12-26 23:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `continuum_ising_phi4_analytic_mass_v2.pdf.ots` certifies `continuum_ising_phi4_analytic_mass_v2.pdf` (SHA-256 `b0dca411730013bf7405944dcdf71d6b96216c45efbe08908c891bd83c782c43`) — **Pending Bitcoin confirmation — submitted 2026-12-26 23:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25670449
- **GitHub:** https://github.com/david44hello/paper_continuum-ising-phi4-analytic-mass/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25670449`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_continuum-ising-phi4-analytic-mass/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_continuum-ising-phi4-analytic-mass`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_continuum-ising-phi4-analytic-mass (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `continuum_ising_phi4_analytic_mass_v2.pdf` and `continuum_ising_phi4_analytic_mass_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
