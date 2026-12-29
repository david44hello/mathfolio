# Cryptographic Timestamp Proof — paper_square-lattice-su2-gapped-spin-liquid (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_square-lattice-su2-gapped-spin-liquid (v3)`
- **Proof Package Generated:** `2026-12-28 23:25:33 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a6e64a7f6e3637806d88a06a9bd28cf4f0df2b1ec41f2b5711e38aeec58c9a85`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 23:25:27 UTC** (signed by DigiCert, serial `0xAB3D5B5F56C673115A0C86DB3D6F7A67`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 23:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `square_lattice_su2_gapped_spin_liquid_v3.pdf` | 570,928 | `73d30797ac7c9486bbbfb42e849a959848d09b8559173ffcb43a449e2f290b9e` |
| `square_lattice_su2_gapped_spin_liquid_v3.tex` | 141,690 | `c8ffd0334561cb2c354824ceb6d78e77ffe8a6b65d29f7e2b4fe7dca18239205` |
| `square_lattice_su2_gapped_spin_liquid_v3_source.zip` | 40,533 | `8cb94d4dec87750c5f0b26c1eca59a7772f65c828d91274cc730c720da25a313` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a6e64a7f6e3637806d88a06a9bd28cf4f0df2b1ec41f2b5711e38aeec58c9a85`) at **`2026-12-28 23:25:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `square_lattice_su2_gapped_spin_liquid_v3.pdf.tsr` certifies `square_lattice_su2_gapped_spin_liquid_v3.pdf` (SHA-256 `73d30797ac7c9486bbbfb42e849a959848d09b8559173ffcb43a449e2f290b9e`) at **`2026-12-28 23:25:27 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a6e64a7f6e3637806d88a06a9bd28cf4f0df2b1ec41f2b5711e38aeec58c9a85`) — **Pending Bitcoin confirmation — submitted 2026-12-28 23:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `square_lattice_su2_gapped_spin_liquid_v3.pdf.ots` certifies `square_lattice_su2_gapped_spin_liquid_v3.pdf` (SHA-256 `73d30797ac7c9486bbbfb42e849a959848d09b8559173ffcb43a449e2f290b9e`) — **Pending Bitcoin confirmation — submitted 2026-12-28 23:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25732546
- **GitHub:** https://github.com/david44hello/paper_square-lattice-su2-gapped-spin-liquid/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25732546`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_square-lattice-su2-gapped-spin-liquid/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_square-lattice-su2-gapped-spin-liquid`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_square-lattice-su2-gapped-spin-liquid (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `square_lattice_su2_gapped_spin_liquid_v3.pdf` and `square_lattice_su2_gapped_spin_liquid_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
