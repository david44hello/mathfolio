# Cryptographic Timestamp Proof — paper_almost_periodic_lipschitz_failure (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_almost_periodic_lipschitz_failure (v1)`
- **Proof Package Generated:** `2026-12-29 11:05:56 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `c1add627aa85fadeaed32ae35a5bac3a171227117853fd667bb23ea1ed358b5a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 11:05:50 UTC** (signed by DigiCert, serial `0x3D061062D01E487964FB002E3A450328`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 11:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `almost_periodic_lipschitz_failure_v1.pdf` | 605,977 | `432ba4e2fbbdcd877a226988080166039c12330bc5aed1146eb61eff1997937c` |
| `almost_periodic_lipschitz_failure_v1.tex` | 121,994 | `4a8b5e3f6ade89c0639c601687908e57f02ecb9a1cbc4dee81bf4613cfc117c2` |
| `almost_periodic_lipschitz_failure_v1_source.zip` | 34,182 | `6d565f6fd8511c899df76dae8f15db011b480ebdbc284a4859e8a235592af388` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `c1add627aa85fadeaed32ae35a5bac3a171227117853fd667bb23ea1ed358b5a`) at **`2026-12-29 11:05:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `almost_periodic_lipschitz_failure_v1.pdf.tsr` certifies `almost_periodic_lipschitz_failure_v1.pdf` (SHA-256 `432ba4e2fbbdcd877a226988080166039c12330bc5aed1146eb61eff1997937c`) at **`2026-12-29 11:05:50 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `c1add627aa85fadeaed32ae35a5bac3a171227117853fd667bb23ea1ed358b5a`) — **Pending Bitcoin confirmation — submitted 2026-12-29 11:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `almost_periodic_lipschitz_failure_v1.pdf.ots` certifies `almost_periodic_lipschitz_failure_v1.pdf` (SHA-256 `432ba4e2fbbdcd877a226988080166039c12330bc5aed1146eb61eff1997937c`) — **Pending Bitcoin confirmation — submitted 2026-12-29 11:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25748613
- **GitHub:** https://github.com/david44hello/paper_almost_periodic_lipschitz_failure/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25748613`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_almost_periodic_lipschitz_failure/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_almost_periodic_lipschitz_failure`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_almost_periodic_lipschitz_failure (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `almost_periodic_lipschitz_failure_v1.pdf` and `almost_periodic_lipschitz_failure_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
