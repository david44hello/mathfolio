# Cryptographic Timestamp Proof — paper_boltzmann_landau_fisher_relaxation (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_boltzmann_landau_fisher_relaxation (v3)`
- **Proof Package Generated:** `2027-01-02 04:00:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8cb05f50bbe1195b2bd74d775a3ef4c24744fbb05999a89c7b29a3373a2cc772`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 04:00:08 UTC** (signed by DigiCert, serial `0x570361EC3B0CEAA0910C2A5B5BC4A174`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 04:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `boltzmann_landau_fisher_relaxation_v3.pdf` | 838,345 | `0922216f1710bdfe097f0cb27a3706031cc1e71544c51502c7d0db84c5897257` |
| `boltzmann_landau_fisher_relaxation_v3.tex` | 210,389 | `bb3e77e161b840bf4390225d03225e66267d3a58bb3a070bb72fe53de8af5235` |
| `boltzmann_landau_fisher_relaxation_v3_source.zip` | 59,183 | `b0b7ad2c204e8eca1bcd1daa83f694f002a85a39e7b2b2ee7408f9ecb8abaa42` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8cb05f50bbe1195b2bd74d775a3ef4c24744fbb05999a89c7b29a3373a2cc772`) at **`2027-01-02 04:00:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `boltzmann_landau_fisher_relaxation_v3.pdf.tsr` certifies `boltzmann_landau_fisher_relaxation_v3.pdf` (SHA-256 `0922216f1710bdfe097f0cb27a3706031cc1e71544c51502c7d0db84c5897257`) at **`2027-01-02 04:00:08 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8cb05f50bbe1195b2bd74d775a3ef4c24744fbb05999a89c7b29a3373a2cc772`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `boltzmann_landau_fisher_relaxation_v3.pdf.ots` certifies `boltzmann_landau_fisher_relaxation_v3.pdf` (SHA-256 `0922216f1710bdfe097f0cb27a3706031cc1e71544c51502c7d0db84c5897257`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25888220
- **GitHub:** https://github.com/david44hello/paper_boltzmann_landau_fisher_relaxation/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25888220`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_boltzmann_landau_fisher_relaxation/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_boltzmann_landau_fisher_relaxation`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_boltzmann_landau_fisher_relaxation (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `boltzmann_landau_fisher_relaxation_v3.pdf` and `boltzmann_landau_fisher_relaxation_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
