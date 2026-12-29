# Cryptographic Timestamp Proof — paper_meissner_flux_repulsive_hubbard (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_meissner_flux_repulsive_hubbard (v3)`
- **Proof Package Generated:** `2026-12-29 09:35:55 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `7e6672d0b680c09ce23afc741d9f2314a2df201a5023baa056020fc49eaf571d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 09:35:49 UTC** (signed by DigiCert, serial `0xA684985DC4060FBBDE2AF574D22174BF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 09:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `meissner_flux_repulsive_hubbard_v3.pdf` | 998,862 | `21edae169b8e1b4f301215596e0a995a2ef65bd2c2cf66ead19c250b0446dfb7` |
| `meissner_flux_repulsive_hubbard_v3.tex` | 235,520 | `2cbb28e1fdd4a53a548c4f8704d2c2cec73a2b1eef6c513e5ad4e183b0a23ced` |
| `meissner_flux_repulsive_hubbard_v3_source.zip` | 239,431 | `faa26588ff4735ccffb41ab1d9c7bccbb750aa2acc0dada16aa39ddfd478a02f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `7e6672d0b680c09ce23afc741d9f2314a2df201a5023baa056020fc49eaf571d`) at **`2026-12-29 09:35:49 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `meissner_flux_repulsive_hubbard_v3.pdf.tsr` certifies `meissner_flux_repulsive_hubbard_v3.pdf` (SHA-256 `21edae169b8e1b4f301215596e0a995a2ef65bd2c2cf66ead19c250b0446dfb7`) at **`2026-12-29 09:35:49 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `7e6672d0b680c09ce23afc741d9f2314a2df201a5023baa056020fc49eaf571d`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `meissner_flux_repulsive_hubbard_v3.pdf.ots` certifies `meissner_flux_repulsive_hubbard_v3.pdf` (SHA-256 `21edae169b8e1b4f301215596e0a995a2ef65bd2c2cf66ead19c250b0446dfb7`) — **Pending Bitcoin confirmation — submitted 2026-12-29 09:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25747378
- **GitHub:** https://github.com/david44hello/paper_meissner_flux_repulsive_hubbard/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25747378`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_meissner_flux_repulsive_hubbard/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_meissner_flux_repulsive_hubbard`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `meissner_flux_repulsive_hubbard_v3.pdf` and `meissner_flux_repulsive_hubbard_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
