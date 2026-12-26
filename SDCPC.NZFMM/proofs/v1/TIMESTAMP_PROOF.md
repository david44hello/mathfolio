# Cryptographic Timestamp Proof — paper_least_energy_and_dissipation_at_given_impulse (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_least_energy_and_dissipation_at_given_impulse (v1)`
- **Proof Package Generated:** `2026-12-26 16:00:29 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b1f6a8f0e17882b42676de2dc2125929ef62cd8801565b217630c6c9e5a60d39`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 16:00:23 UTC** (signed by DigiCert, serial `0x600E0224764DAD559709E6F358A28D34`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 16:00 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `least_energy_and_dissipation_at_given_impulse_v1.pdf` | 688,316 | `be8b62bbed9f6f658486a8c5b14477070d2f3db29f22a2222cc69e17be62f618` |
| `least_energy_and_dissipation_at_given_impulse_v1.tex` | 116,047 | `0048f4a8298b2ae897e429d32fa123742ac022458c24e90e15d54323adb2f580` |
| `least_energy_and_dissipation_at_given_impulse_v1_source.zip` | 99,974 | `39613cb06f111419d972e16648bf1ec6cf4949adabfe3276737e50ab6e90588b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b1f6a8f0e17882b42676de2dc2125929ef62cd8801565b217630c6c9e5a60d39`) at **`2026-12-26 16:00:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `least_energy_and_dissipation_at_given_impulse_v1.pdf.tsr` certifies `least_energy_and_dissipation_at_given_impulse_v1.pdf` (SHA-256 `be8b62bbed9f6f658486a8c5b14477070d2f3db29f22a2222cc69e17be62f618`) at **`2026-12-26 16:00:23 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b1f6a8f0e17882b42676de2dc2125929ef62cd8801565b217630c6c9e5a60d39`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `least_energy_and_dissipation_at_given_impulse_v1.pdf.ots` certifies `least_energy_and_dissipation_at_given_impulse_v1.pdf` (SHA-256 `be8b62bbed9f6f658486a8c5b14477070d2f3db29f22a2222cc69e17be62f618`) — **Pending Bitcoin confirmation — submitted 2026-12-26 16:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25660632
- **GitHub:** https://github.com/david44hello/paper_least_energy_and_dissipation_at_given_impulse/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25660632`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_least_energy_and_dissipation_at_given_impulse/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_least_energy_and_dissipation_at_given_impulse`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_least_energy_and_dissipation_at_given_impulse (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `least_energy_and_dissipation_at_given_impulse_v1.pdf` and `least_energy_and_dissipation_at_given_impulse_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
