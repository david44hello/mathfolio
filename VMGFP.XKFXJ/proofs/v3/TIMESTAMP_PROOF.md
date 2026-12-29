# Cryptographic Timestamp Proof — paper_finite_stefan_boltzmann (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_finite_stefan_boltzmann (v3)`
- **Proof Package Generated:** `2026-12-29 02:35:42 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `94e003df83174a2b68a8aa19e15d80665f664b7007c76fabd1f2fcf0819bdd24`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 02:35:41 UTC** (signed by DigiCert, serial `0x743BF1469BAD94AA1608847F0726D105`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 02:35 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `finite_stefan_boltzmann_law_v3.pdf` | 1,662,274 | `cdd529b0af42b7660d2b44f54409e765ee222899c61e250bb4587fbe7d1c6d79` |
| `finite_stefan_boltzmann_law_v3.tex` | 156,273 | `661d5a7cb8c994a09bd64b92ef247fef05773063f4fee59ed3c2691cf92e2528` |
| `finite_stefan_boltzmann_law_v3_source.zip` | 3,005,253 | `5141b8af3af4b0f982a9037eaa83c7f42c2cc00fd4cdf1d442eee6859d7b534b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `94e003df83174a2b68a8aa19e15d80665f664b7007c76fabd1f2fcf0819bdd24`) at **`2026-12-29 02:35:41 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `finite_stefan_boltzmann_law_v3.pdf.tsr` certifies `finite_stefan_boltzmann_law_v3.pdf` (SHA-256 `cdd529b0af42b7660d2b44f54409e765ee222899c61e250bb4587fbe7d1c6d79`) at **`2026-12-29 02:35:41 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `94e003df83174a2b68a8aa19e15d80665f664b7007c76fabd1f2fcf0819bdd24`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `finite_stefan_boltzmann_law_v3.pdf.ots` certifies `finite_stefan_boltzmann_law_v3.pdf` (SHA-256 `cdd529b0af42b7660d2b44f54409e765ee222899c61e250bb4587fbe7d1c6d79`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:35 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25735898
- **GitHub:** https://github.com/david44hello/paper_finite_stefan_boltzmann/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25735898`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_finite_stefan_boltzmann/tree/v3`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_finite_stefan_boltzmann`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_finite_stefan_boltzmann (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `finite_stefan_boltzmann_law_v3.pdf` and `finite_stefan_boltzmann_law_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
