# Cryptographic Timestamp Proof — paper_quantum_van_der_waals_self_bound (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_quantum_van_der_waals_self_bound (v3)`
- **Proof Package Generated:** `2026-12-28 00:45:31 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b06a185a5eb8185e4f7f0d23f25e39687b799348636cf5c31821ed21fd19b999`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 00:45:24 UTC** (signed by DigiCert, serial `0x7CC545CE99D5C9FCEAD4593E59C77656`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981913 at 2026-12-28 01:01:53 UTC** (block hash `00000000000000000000953a074aa6bddb803e06c1ea78bc974981c21f0fff66`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `quantum_van_der_waals_self_bound_v3.pdf` | 980,784 | `45dec5b1cb9c4d9014e3a8b4ee947fac2898b6902bcd213492c7735747de392b` |
| `quantum_van_der_waals_self_bound_v3.tex` | 160,162 | `15f599509cd04fdc38cf0e53e0cd328a38061d3685382642b3d0a11473881c96` |
| `quantum_van_der_waals_self_bound_v3_source.zip` | 264,486 | `ec9d8a475d4fcb480fe606071a8643afdf83b25474c3b3b911b0f42028b58e22` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b06a185a5eb8185e4f7f0d23f25e39687b799348636cf5c31821ed21fd19b999`) at **`2026-12-28 00:45:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `quantum_van_der_waals_self_bound_v3.pdf.tsr` certifies `quantum_van_der_waals_self_bound_v3.pdf` (SHA-256 `45dec5b1cb9c4d9014e3a8b4ee947fac2898b6902bcd213492c7735747de392b`) at **`2026-12-28 00:45:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b06a185a5eb8185e4f7f0d23f25e39687b799348636cf5c31821ed21fd19b999`) — **Confirmed in Bitcoin block #981913 at `2026-12-28 01:01:53 UTC`** (block `00000000000000000000953a074aa6bddb803e06c1ea78bc974981c21f0fff66`).
- **OpenTimestamps (`.ots`):** `quantum_van_der_waals_self_bound_v3.pdf.ots` certifies `quantum_van_der_waals_self_bound_v3.pdf` (SHA-256 `45dec5b1cb9c4d9014e3a8b4ee947fac2898b6902bcd213492c7735747de392b`) — **Confirmed in Bitcoin block #981913 at `2026-12-28 01:01:53 UTC`** (block `00000000000000000000953a074aa6bddb803e06c1ea78bc974981c21f0fff66`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25701117
- **GitHub:** https://github.com/david44hello/paper_quantum_van_der_waals_self_bound/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25701117`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_quantum_van_der_waals_self_bound/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_quantum_van_der_waals_self_bound`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_quantum_van_der_waals_self_bound (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `quantum_van_der_waals_self_bound_v3.pdf` and `quantum_van_der_waals_self_bound_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
