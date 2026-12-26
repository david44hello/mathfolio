# Cryptographic Timestamp Proof — paper_square-lattice-su2-gapped-spin-liquid (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_square-lattice-su2-gapped-spin-liquid (v1)`
- **Proof Package Generated:** `2026-12-26 03:30:25 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b00a1159848aab463474633a6d1e3402ab6d3fa8479ed07b247237969933a8b8`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 03:30:19 UTC** (signed by DigiCert, serial `0xA75C797AE2F47EB423DB98C79B988DF7`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 03:30 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `square_lattice_su2_gapped_spin_liquid_v1.pdf` | 417,401 | `fca9caff3565b4f1542a80de21592361eb0dd3dc035e1b1ac80e33927ab13554` |
| `square_lattice_su2_gapped_spin_liquid_v1.tex` | 58,320 | `f665c58ce57a401575c7c9248c1df51fb364ad2d1681538f20c82e140b8a01ad` |
| `square_lattice_su2_gapped_spin_liquid_v1_source.zip` | 22,217 | `8a1ebabf16608890449bebc908d9622f45b89de04a4ac364c6247d64ffb74559` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b00a1159848aab463474633a6d1e3402ab6d3fa8479ed07b247237969933a8b8`) at **`2026-12-26 03:30:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `square_lattice_su2_gapped_spin_liquid_v1.pdf.tsr` certifies `square_lattice_su2_gapped_spin_liquid_v1.pdf` (SHA-256 `fca9caff3565b4f1542a80de21592361eb0dd3dc035e1b1ac80e33927ab13554`) at **`2026-12-26 03:30:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b00a1159848aab463474633a6d1e3402ab6d3fa8479ed07b247237969933a8b8`) — **Pending Bitcoin confirmation — submitted 2026-12-26 03:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `square_lattice_su2_gapped_spin_liquid_v1.pdf.ots` certifies `square_lattice_su2_gapped_spin_liquid_v1.pdf` (SHA-256 `fca9caff3565b4f1542a80de21592361eb0dd3dc035e1b1ac80e33927ab13554`) — **Pending Bitcoin confirmation — submitted 2026-12-26 03:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25645683
- **GitHub:** https://github.com/david44hello/paper_square-lattice-su2-gapped-spin-liquid/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25645683`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_square-lattice-su2-gapped-spin-liquid/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_square-lattice-su2-gapped-spin-liquid`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_square-lattice-su2-gapped-spin-liquid (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `square_lattice_su2_gapped_spin_liquid_v1.pdf` and `square_lattice_su2_gapped_spin_liquid_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
