# Cryptographic Timestamp Proof — paper_square-lattice-su2-gapped-spin-liquid (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_square-lattice-su2-gapped-spin-liquid (v2)`
- **Proof Package Generated:** `2026-12-26 07:15:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a637765991f4609e124777d5ca250bab78ad77450ce18e9609bc1e7c71586060`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 07:15:21 UTC** (signed by DigiCert, serial `0x89E1F7A1856EFCA9B9B4A0932C20C6D0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 07:15 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `square_lattice_su2_gapped_spin_liquid_v2.pdf` | 441,648 | `a609a8fed56bc59f2aeafbdad182a6c23dcae2fa29f3d2f2e97757a37805d101` |
| `square_lattice_su2_gapped_spin_liquid_v2.tex` | 58,703 | `9446233f5cccf381f4add36d78964edbe3930326fc3aad6ab2204b165c6f80ed` |
| `square_lattice_su2_gapped_spin_liquid_v2_source.zip` | 22,296 | `30661c9ef268aa76ce30d866abf5e679b7bf6ca1f09b762a52f4512cac88b3aa` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a637765991f4609e124777d5ca250bab78ad77450ce18e9609bc1e7c71586060`) at **`2026-12-26 07:15:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `square_lattice_su2_gapped_spin_liquid_v2.pdf.tsr` certifies `square_lattice_su2_gapped_spin_liquid_v2.pdf` (SHA-256 `a609a8fed56bc59f2aeafbdad182a6c23dcae2fa29f3d2f2e97757a37805d101`) at **`2026-12-26 07:15:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a637765991f4609e124777d5ca250bab78ad77450ce18e9609bc1e7c71586060`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `square_lattice_su2_gapped_spin_liquid_v2.pdf.ots` certifies `square_lattice_su2_gapped_spin_liquid_v2.pdf` (SHA-256 `a609a8fed56bc59f2aeafbdad182a6c23dcae2fa29f3d2f2e97757a37805d101`) — **Pending Bitcoin confirmation — submitted 2026-12-26 07:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25649117
- **GitHub:** https://github.com/david44hello/paper_square-lattice-su2-gapped-spin-liquid/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25649117`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_square-lattice-su2-gapped-spin-liquid/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_square-lattice-su2-gapped-spin-liquid`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_square-lattice-su2-gapped-spin-liquid (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `square_lattice_su2_gapped_spin_liquid_v2.pdf` and `square_lattice_su2_gapped_spin_liquid_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
