# Cryptographic Timestamp Proof — paper_carlen-lieb-reuvers-fermionic-purity-entropy (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_carlen-lieb-reuvers-fermionic-purity-entropy (v4)`
- **Proof Package Generated:** `2026-12-23 05:09:19 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `13e797e7f366395e33cb3b33d1283b764c215e26a719f2d421de49f56679cc3b`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 05:09:13 UTC** (signed by DigiCert, serial `0xDC06888D019EEF3938988983F69815DF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 05:09 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `carlen_lieb_reuvers_fermionic_purity_entropy_v4_frozen.pdf` | 872,553 | `321dcf8d069d75f7e65949d578637a0cb0c797eab2a086375dab996ad20ba9ed` |
| `carlen_lieb_reuvers_fermionic_purity_entropy_v4.tex` | 145,374 | `6e0e65962b927ef1a68f302da7c61bedbb6f30abce3fa95c6d293f648277cc5d` |
| `carlen_lieb_reuvers_fermionic_purity_entropy_v4_source.zip` | 46,747 | `b5b2ffa206caf39a369a0d512e932f95bd07e2c7b4cd121119a851069210a6e2` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `13e797e7f366395e33cb3b33d1283b764c215e26a719f2d421de49f56679cc3b`) at **`2026-12-23 05:09:13 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `carlen_lieb_reuvers_fermionic_purity_entropy_v4_frozen.pdf.tsr` certifies `carlen_lieb_reuvers_fermionic_purity_entropy_v4_frozen.pdf` (SHA-256 `321dcf8d069d75f7e65949d578637a0cb0c797eab2a086375dab996ad20ba9ed`) at **`2026-12-23 05:09:13 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `13e797e7f366395e33cb3b33d1283b764c215e26a719f2d421de49f56679cc3b`) — **Pending Bitcoin confirmation — submitted 2026-12-23 05:09 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `carlen_lieb_reuvers_fermionic_purity_entropy_v4_frozen.pdf.ots` certifies `carlen_lieb_reuvers_fermionic_purity_entropy_v4_frozen.pdf` (SHA-256 `321dcf8d069d75f7e65949d578637a0cb0c797eab2a086375dab996ad20ba9ed`) — **Pending Bitcoin confirmation — submitted 2026-12-23 05:09 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25452018
- **GitHub:** https://github.com/david44hello/paper_carlen-lieb-reuvers-fermionic-purity-entropy/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25452018`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_carlen-lieb-reuvers-fermionic-purity-entropy/tree/v4`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_carlen-lieb-reuvers-fermionic-purity-entropy`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `carlen_lieb_reuvers_fermionic_purity_entropy_v4_frozen.pdf` and `carlen_lieb_reuvers_fermionic_purity_entropy_v4_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
