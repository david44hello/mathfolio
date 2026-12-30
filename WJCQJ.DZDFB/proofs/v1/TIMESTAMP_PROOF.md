# Cryptographic Timestamp Proof — paper_boltzmann_renormalized_mass_entropy (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_boltzmann_renormalized_mass_entropy (v1)`
- **Proof Package Generated:** `2026-12-30 20:50:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `227c603ecec965f57f5dd09fb3b73e2aded26b4a5ad2745acf61c9da59980c61`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 20:50:06 UTC** (signed by DigiCert, serial `0xD62FBF2D1DA6867585D15250C0D63527`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 20:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `boltzmann_renormalized_mass_entropy_v1.pdf` | 673,723 | `11ac8d3a23dca8a8a450e050840c5867622e8b57200069b210ecae7f8e959cdd` |
| `boltzmann_renormalized_mass_entropy_v1.tex` | 140,648 | `c70b00fe751d6cceff289ccd0c8a156725096028f5fb072c6488bc5742c90cd7` |
| `boltzmann_renormalized_mass_entropy_v1_source.zip` | 43,279 | `d8308f10742bd747d3fd341dad0b881f6442eab7e911e864b3e83161b6a86b18` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `227c603ecec965f57f5dd09fb3b73e2aded26b4a5ad2745acf61c9da59980c61`) at **`2026-12-30 20:50:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `boltzmann_renormalized_mass_entropy_v1.pdf.tsr` certifies `boltzmann_renormalized_mass_entropy_v1.pdf` (SHA-256 `11ac8d3a23dca8a8a450e050840c5867622e8b57200069b210ecae7f8e959cdd`) at **`2026-12-30 20:50:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `227c603ecec965f57f5dd09fb3b73e2aded26b4a5ad2745acf61c9da59980c61`) — **Pending Bitcoin confirmation — submitted 2026-12-30 20:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `boltzmann_renormalized_mass_entropy_v1.pdf.ots` certifies `boltzmann_renormalized_mass_entropy_v1.pdf` (SHA-256 `11ac8d3a23dca8a8a450e050840c5867622e8b57200069b210ecae7f8e959cdd`) — **Pending Bitcoin confirmation — submitted 2026-12-30 20:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25808124
- **GitHub:** https://github.com/david44hello/paper_boltzmann_renormalized_mass_entropy/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25808124`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_boltzmann_renormalized_mass_entropy/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_boltzmann_renormalized_mass_entropy`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_boltzmann_renormalized_mass_entropy (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `boltzmann_renormalized_mass_entropy_v1.pdf` and `boltzmann_renormalized_mass_entropy_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
