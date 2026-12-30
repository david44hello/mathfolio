# Cryptographic Timestamp Proof — paper_hard_sphere_gas_diffusion_waves (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hard_sphere_gas_diffusion_waves (v1)`
- **Proof Package Generated:** `2026-12-30 09:10:35 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a74e93b58de908163fcbc2d46d9839e85e852f37817d3b64793fd7a545b91cd0`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 09:10:29 UTC** (signed by DigiCert, serial `0x1BDE9751A37D1C0360FA5C764679C37F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 09:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hard_sphere_gas_diffusion_waves_v1.pdf` | 1,707,200 | `8081fe52991afb466ad0416d6ef9db869f725d84e30c5cf4357cbc695929e88d` |
| `hard_sphere_gas_diffusion_waves_v1.tex` | 718,292 | `b8fb8774b27df89714169211f96bb8d8677e143fe5af8c2bd61e05cb8b170399` |
| `hard_sphere_gas_diffusion_waves_v1_source.zip` | 201,426 | `ed713815aa006f4617c3d8e0841ead2d2ac2cd54ec34ca5cc302594161212d10` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a74e93b58de908163fcbc2d46d9839e85e852f37817d3b64793fd7a545b91cd0`) at **`2026-12-30 09:10:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hard_sphere_gas_diffusion_waves_v1.pdf.tsr` certifies `hard_sphere_gas_diffusion_waves_v1.pdf` (SHA-256 `8081fe52991afb466ad0416d6ef9db869f725d84e30c5cf4357cbc695929e88d`) at **`2026-12-30 09:10:29 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a74e93b58de908163fcbc2d46d9839e85e852f37817d3b64793fd7a545b91cd0`) — **Pending Bitcoin confirmation — submitted 2026-12-30 09:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hard_sphere_gas_diffusion_waves_v1.pdf.ots` certifies `hard_sphere_gas_diffusion_waves_v1.pdf` (SHA-256 `8081fe52991afb466ad0416d6ef9db869f725d84e30c5cf4357cbc695929e88d`) — **Pending Bitcoin confirmation — submitted 2026-12-30 09:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25783681
- **GitHub:** https://github.com/david44hello/paper_hard_sphere_gas_diffusion_waves/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25783681`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hard_sphere_gas_diffusion_waves/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hard_sphere_gas_diffusion_waves`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hard_sphere_gas_diffusion_waves (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hard_sphere_gas_diffusion_waves_v1.pdf` and `hard_sphere_gas_diffusion_waves_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
