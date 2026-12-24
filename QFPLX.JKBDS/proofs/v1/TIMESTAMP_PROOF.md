# Cryptographic Timestamp Proof — paper_one-connected-region-hubbard-model (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_one-connected-region-hubbard-model (v1)`
- **Proof Package Generated:** `2026-12-24 04:12:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `96670272961677125f94b16942f4e303de1805a4ae1d32dd70127b73c76c5671`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 04:12:19 UTC** (signed by DigiCert, serial `0x7AAA6987B733EE76E334C3F613777700`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 04:12 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `one_connected_region_hubbard_model_v1.pdf` | 595,133 | `5f63f316619fc57b6a3967aa7240a8e11f49e3c7f2d71060bf18210795d24b31` |
| `one_connected_region_hubbard_model_v1.tex` | 115,450 | `29e151020e990f15cd99a7e2a94a9cb9b77d3d846f5174a222ee36d339084b3b` |
| `one_connected_region_hubbard_model_v1_source.zip` | 36,237 | `e0411397714e8dc80dc72ae8cdba1340858c0b3f373b356df07650a1e3109837` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `96670272961677125f94b16942f4e303de1805a4ae1d32dd70127b73c76c5671`) at **`2026-12-24 04:12:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `one_connected_region_hubbard_model_v1.pdf.tsr` certifies `one_connected_region_hubbard_model_v1.pdf` (SHA-256 `5f63f316619fc57b6a3967aa7240a8e11f49e3c7f2d71060bf18210795d24b31`) at **`2026-12-24 04:12:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `96670272961677125f94b16942f4e303de1805a4ae1d32dd70127b73c76c5671`) — **Pending Bitcoin confirmation — submitted 2026-12-24 04:12 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `one_connected_region_hubbard_model_v1.pdf.ots` certifies `one_connected_region_hubbard_model_v1.pdf` (SHA-256 `5f63f316619fc57b6a3967aa7240a8e11f49e3c7f2d71060bf18210795d24b31`) — **Pending Bitcoin confirmation — submitted 2026-12-24 04:12 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25587910
- **GitHub:** https://github.com/david44hello/paper_one-connected-region-hubbard-model/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25587910`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_one-connected-region-hubbard-model/tree/v1`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_one-connected-region-hubbard-model`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `one_connected_region_hubbard_model_v1.pdf` and `one_connected_region_hubbard_model_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
