# Cryptographic Timestamp Proof — paper_percolation_exponents_periodic_triangulations (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_percolation_exponents_periodic_triangulations (v2)`
- **Proof Package Generated:** `2026-12-26 21:05:38 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `2a1f2580c3ea4bfa163fe311a30fd3fbc9cc941e26727b973dcae46306d8cc41`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 21:05:36 UTC** (signed by DigiCert, serial `0x139D121F1F23FACA0C4060E261C27339`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 21:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `percolation_exponents_periodic_triangulations_v2.pdf` | 899,622 | `10c6d5b6436240c2927a13ecf08909ad39b1a7601df4ab9fa160318bbf2b95ea` |
| `percolation_exponents_periodic_triangulations_v2.tex` | 250,168 | `a81a9313dfb3b87e17954ee989a8182e8ce38d06f089e1e7eb6f70f4b5ca6e3f` |
| `percolation_exponents_periodic_triangulations_v2_source.zip` | 150,722 | `fc3f854ca00cc6925bdd3706cfac5eedaf737609910b65c878a09c5754094b24` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `2a1f2580c3ea4bfa163fe311a30fd3fbc9cc941e26727b973dcae46306d8cc41`) at **`2026-12-26 21:05:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `percolation_exponents_periodic_triangulations_v2.pdf.tsr` certifies `percolation_exponents_periodic_triangulations_v2.pdf` (SHA-256 `10c6d5b6436240c2927a13ecf08909ad39b1a7601df4ab9fa160318bbf2b95ea`) at **`2026-12-26 21:05:36 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `2a1f2580c3ea4bfa163fe311a30fd3fbc9cc941e26727b973dcae46306d8cc41`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `percolation_exponents_periodic_triangulations_v2.pdf.ots` certifies `percolation_exponents_periodic_triangulations_v2.pdf` (SHA-256 `10c6d5b6436240c2927a13ecf08909ad39b1a7601df4ab9fa160318bbf2b95ea`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25666902
- **GitHub:** https://github.com/david44hello/paper_percolation_exponents_periodic_triangulations/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25666902`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_percolation_exponents_periodic_triangulations/tree/v2`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_percolation_exponents_periodic_triangulations`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_percolation_exponents_periodic_triangulations (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `percolation_exponents_periodic_triangulations_v2.pdf` and `percolation_exponents_periodic_triangulations_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
