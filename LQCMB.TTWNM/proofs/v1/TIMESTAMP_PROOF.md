# Cryptographic Timestamp Proof — paper_hubbard-model-hole-rich-droplets-spin-entropy-coulomb-repulsion (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-hole-rich-droplets-spin-entropy-coulomb-repulsion (v1)`
- **Proof Package Generated:** `2026-12-24 19:50:28 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2fc7a78932b81d9625e178c18bb95d1889166c1009f6dc3aef8c254c798282ba`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 19:50:24 UTC** (signed by DigiCert, serial `0x310C854C527EFB507B19D3D632125F69`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 19:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_hole_rich_droplets_spin_entropy_v1.pdf` | 658,928 | `d870e0dfd18bbaf9e7e4528fb7241f7941913e899140257277115dcb4b022186` |
| `hubbard_model_hole_rich_droplets_spin_entropy_v1.tex` | 143,881 | `338b71143bc5afb98545e0372ab74ea0c9001026602a7e96833ef509f64d04c7` |
| `hubbard_model_hole_rich_droplets_spin_entropy_v1_source.zip` | 42,840 | `630633ffef5ad11dd850c44f7d12d837642d05878b0a45ad97173f63bf353e5c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2fc7a78932b81d9625e178c18bb95d1889166c1009f6dc3aef8c254c798282ba`) at **`2026-12-24 19:50:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_hole_rich_droplets_spin_entropy_v1.pdf.tsr` certifies `hubbard_model_hole_rich_droplets_spin_entropy_v1.pdf` (SHA-256 `d870e0dfd18bbaf9e7e4528fb7241f7941913e899140257277115dcb4b022186`) at **`2026-12-24 19:50:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2fc7a78932b81d9625e178c18bb95d1889166c1009f6dc3aef8c254c798282ba`) — **Pending Bitcoin confirmation — submitted 2026-12-24 19:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_hole_rich_droplets_spin_entropy_v1.pdf.ots` certifies `hubbard_model_hole_rich_droplets_spin_entropy_v1.pdf` (SHA-256 `d870e0dfd18bbaf9e7e4528fb7241f7941913e899140257277115dcb4b022186`) — **Pending Bitcoin confirmation — submitted 2026-12-24 19:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25611727
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-hole-rich-droplets-spin-entropy-coulomb-repulsion/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25611727`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-hole-rich-droplets-spin-entropy-coulomb-repulsion/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-hole-rich-droplets-spin-entropy-coulomb-repulsion`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-hole-rich-droplets-spin-entropy-coulomb-repulsion (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_hole_rich_droplets_spin_entropy_v1.pdf` and `hubbard_model_hole_rich_droplets_spin_entropy_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
