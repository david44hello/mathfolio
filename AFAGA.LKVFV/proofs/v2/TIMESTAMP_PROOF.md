# Cryptographic Timestamp Proof — paper_gl3-potential-automorphy-base-change (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_gl3-potential-automorphy-base-change (v2)`
- **Proof Package Generated:** `2026-12-23 10:59:11 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `eb377a94ef6996ae89168e3b82d7862365b813a70a4da9355ba5be2686353d5d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 10:59:10 UTC** (signed by DigiCert, serial `0x35B799F9F42B737EB6B044AF4E5B082C`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 10:59 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `gl3_potential_automorphy_base_change_v2_frozen.pdf` | 520,733 | `8e3489a1d5e535bfe7b32347f7781e7df8ce276303f2c843a266d1a7779ded70` |
| `gl3_potential_automorphy_base_change_v2.tex` | 93,373 | `9cb2693f786631093efe4d7ef6b374d1c3f8ecb11a9c5fb644d8a917be15886a` |
| `gl3_potential_automorphy_base_change_v2_source.zip` | 31,689 | `6f21612193b5026eb747b71b776e619bde3a36460268424d4d505b5460f91e01` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `eb377a94ef6996ae89168e3b82d7862365b813a70a4da9355ba5be2686353d5d`) at **`2026-12-23 10:59:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `gl3_potential_automorphy_base_change_v2_frozen.pdf.tsr` certifies `gl3_potential_automorphy_base_change_v2_frozen.pdf` (SHA-256 `8e3489a1d5e535bfe7b32347f7781e7df8ce276303f2c843a266d1a7779ded70`) at **`2026-12-23 10:59:10 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `eb377a94ef6996ae89168e3b82d7862365b813a70a4da9355ba5be2686353d5d`) — **Pending Bitcoin confirmation — submitted 2026-12-23 10:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `gl3_potential_automorphy_base_change_v2_frozen.pdf.ots` certifies `gl3_potential_automorphy_base_change_v2_frozen.pdf` (SHA-256 `8e3489a1d5e535bfe7b32347f7781e7df8ce276303f2c843a266d1a7779ded70`) — **Pending Bitcoin confirmation — submitted 2026-12-23 10:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25561998
- **GitHub:** https://github.com/david44hello/paper_gl3-potential-automorphy-base-change/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25561998`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_gl3-potential-automorphy-base-change/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_gl3-potential-automorphy-base-change`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `gl3_potential_automorphy_base_change_v2_frozen.pdf` and `gl3_potential_automorphy_base_change_v2_frozen.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
