# Cryptographic Timestamp Proof — paper_soft_potential_boltzmann_landau (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_soft_potential_boltzmann_landau (v1)`
- **Proof Package Generated:** `2026-12-31 14:42:10 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `41aabe6b842ed1cb990aa0030d4b16857a40aef2b7a4abe6fca0fba1edb2b85d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 14:42:04 UTC** (signed by DigiCert, serial `0xFD43F3B9EC55FF48833948C9DB57A0ED`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 14:42 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `soft_potential_boltzmann_landau_v1.pdf` | 796,316 | `9d03968fcba9179736ca57d71bb10eb3fc76014b6efc91447d6c8d49719ae122` |
| `soft_potential_boltzmann_landau_v1.tex` | 170,908 | `04a8ac73994f5faa0c9b91e0f7d61efe6e92aa0467e7364627c7d624ffeddd80` |
| `soft_potential_boltzmann_landau_v1_source.zip` | 49,537 | `ddfa1a5fea0160aa6751f467c8b73b96dfc3ddaf8ccb946d9addcb1007e18294` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `41aabe6b842ed1cb990aa0030d4b16857a40aef2b7a4abe6fca0fba1edb2b85d`) at **`2026-12-31 14:42:04 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `soft_potential_boltzmann_landau_v1.pdf.tsr` certifies `soft_potential_boltzmann_landau_v1.pdf` (SHA-256 `9d03968fcba9179736ca57d71bb10eb3fc76014b6efc91447d6c8d49719ae122`) at **`2026-12-31 14:42:04 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `41aabe6b842ed1cb990aa0030d4b16857a40aef2b7a4abe6fca0fba1edb2b85d`) — **Pending Bitcoin confirmation — submitted 2026-12-31 14:42 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `soft_potential_boltzmann_landau_v1.pdf.ots` certifies `soft_potential_boltzmann_landau_v1.pdf` (SHA-256 `9d03968fcba9179736ca57d71bb10eb3fc76014b6efc91447d6c8d49719ae122`) — **Pending Bitcoin confirmation — submitted 2026-12-31 14:42 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25835521
- **GitHub:** https://github.com/david44hello/paper_soft_potential_boltzmann_landau/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25835521`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_soft_potential_boltzmann_landau/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_soft_potential_boltzmann_landau`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_soft_potential_boltzmann_landau (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `soft_potential_boltzmann_landau_v1.pdf` and `soft_potential_boltzmann_landau_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
