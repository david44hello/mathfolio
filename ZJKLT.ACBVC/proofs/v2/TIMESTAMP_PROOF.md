# Cryptographic Timestamp Proof — paper_strong-approximation-kummer-k3-orbits (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_strong-approximation-kummer-k3-orbits (v2)`
- **Proof Package Generated:** `2026-12-23 15:04:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d316cb1f314b84592355f316462504951656ae894958fcf500c566c92de9dd45`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 15:04:24 UTC** (signed by DigiCert, serial `0xDFEC3203528706222DA4A5BD4C4CFBC2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981319 at 2026-12-23 15:19:56 UTC** (block hash `00000000000000000001b5de86ee668b9dc823a7b276027e63519d1802d0a839`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `strong_approximation_kummer_k3_orbits_v2_frozen.pdf` | 542,716 | `3f0fb656424c28b8ebee6adc1cb34cf2afd32fe342be7ecafefb07f732342d2f` |
| `strong_approximation_kummer_k3_orbits_v2_source.zip` | 21,352 | `07eef619d4da8f584cc3322b463e6ebc88920cc89e90ecd51c15b28c60126265` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d316cb1f314b84592355f316462504951656ae894958fcf500c566c92de9dd45`) at **`2026-12-23 15:04:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `strong_approximation_kummer_k3_orbits_v2_frozen.pdf.tsr` certifies `strong_approximation_kummer_k3_orbits_v2_frozen.pdf` (SHA-256 `3f0fb656424c28b8ebee6adc1cb34cf2afd32fe342be7ecafefb07f732342d2f`) at **`2026-12-23 15:04:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d316cb1f314b84592355f316462504951656ae894958fcf500c566c92de9dd45`) — **Confirmed in Bitcoin block #981319 at `2026-12-23 15:19:56 UTC`** (block `00000000000000000001b5de86ee668b9dc823a7b276027e63519d1802d0a839`).
- **OpenTimestamps (`.ots`):** `strong_approximation_kummer_k3_orbits_v2_frozen.pdf.ots` certifies `strong_approximation_kummer_k3_orbits_v2_frozen.pdf` (SHA-256 `3f0fb656424c28b8ebee6adc1cb34cf2afd32fe342be7ecafefb07f732342d2f`) — **Confirmed in Bitcoin block #981319 at `2026-12-23 15:19:56 UTC`** (block `00000000000000000001b5de86ee668b9dc823a7b276027e63519d1802d0a839`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25569222
- **GitHub:** https://github.com/david44hello/paper_strong-approximation-kummer-k3-orbits/tree/v2
- **Wayback Machine** (`https://zenodo.org/records/25569222`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_strong-approximation-kummer-k3-orbits/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_strong-approximation-kummer-k3-orbits`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_strong-approximation-kummer-k3-orbits (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `strong_approximation_kummer_k3_orbits_v2_frozen.pdf` and `strong_approximation_kummer_k3_orbits_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
