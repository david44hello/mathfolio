# Cryptographic Timestamp Proof — paper_lattice-ising-analytic-correlation-length (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_lattice-ising-analytic-correlation-length (v2)`
- **Proof Package Generated:** `2026-12-26 02:45:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9e14aeb3fdd4103e76a3499b3dbcf5dcd46e67d6d8af4896a6b3ccd7a03f6920`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 02:45:22 UTC** (signed by DigiCert, serial `0x139F23121EF6D2D55BED4A1DB3846A68`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 02:45 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `lattice_ising_analytic_correlation_length_v2.pdf` | 566,020 | `8b8d9da0af58a961d03dff7112d3c9757b88f6074ba48154d208e8576f6d88a4` |
| `lattice_ising_analytic_correlation_length_v2.tex` | 94,637 | `dd068226c66bdd63b98765f9df039f69e03bcaae0a13c74796adedf500c9d894` |
| `lattice_ising_analytic_correlation_length_v2_source.zip` | 30,333 | `ee9c70ae2f7f1681cc6a342dc87d30a3520466966e4a9173cd5d61840c565349` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9e14aeb3fdd4103e76a3499b3dbcf5dcd46e67d6d8af4896a6b3ccd7a03f6920`) at **`2026-12-26 02:45:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `lattice_ising_analytic_correlation_length_v2.pdf.tsr` certifies `lattice_ising_analytic_correlation_length_v2.pdf` (SHA-256 `8b8d9da0af58a961d03dff7112d3c9757b88f6074ba48154d208e8576f6d88a4`) at **`2026-12-26 02:45:22 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9e14aeb3fdd4103e76a3499b3dbcf5dcd46e67d6d8af4896a6b3ccd7a03f6920`) — **Pending Bitcoin confirmation — submitted 2026-12-26 02:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `lattice_ising_analytic_correlation_length_v2.pdf.ots` certifies `lattice_ising_analytic_correlation_length_v2.pdf` (SHA-256 `8b8d9da0af58a961d03dff7112d3c9757b88f6074ba48154d208e8576f6d88a4`) — **Pending Bitcoin confirmation — submitted 2026-12-26 02:45 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25645429
- **GitHub:** https://github.com/david44hello/paper_lattice-ising-analytic-correlation-length/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25645429`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_lattice-ising-analytic-correlation-length/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_lattice-ising-analytic-correlation-length`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_lattice-ising-analytic-correlation-length (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `lattice_ising_analytic_correlation_length_v2.pdf` and `lattice_ising_analytic_correlation_length_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
