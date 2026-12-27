# Cryptographic Timestamp Proof — paper_3d-ising-ordered-phase-mass-gap (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d-ising-ordered-phase-mass-gap (v4)`
- **Proof Package Generated:** `2026-12-27 23:50:34 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `335a323ac9025ab32c14ac395b27264b7a8121d6159bf87079960f4cfe98fb98`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 23:50:28 UTC** (signed by DigiCert, serial `0xBFFAE9148ADB7E086C4667650D3B81EF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 23:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_ising_ordered_phase_mass_gap_v4.pdf` | 1,270,410 | `0afa076da488e6a9826265debc6158dc73b4c564ecf39605acbf6e1224d40280` |
| `3d_ising_ordered_phase_mass_gap_v4.tex` | 396,406 | `eb75f75db3662a4818d4f3bc426c1a0013547a8fdf938c447a9ffbce14e47ac7` |
| `3d_ising_ordered_phase_mass_gap_v4_source.zip` | 198,186 | `42f99cca33285f73c2a7411388e48d584e299418a5ef01f25e347182adec5057` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `335a323ac9025ab32c14ac395b27264b7a8121d6159bf87079960f4cfe98fb98`) at **`2026-12-27 23:50:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_ising_ordered_phase_mass_gap_v4.pdf.tsr` certifies `3d_ising_ordered_phase_mass_gap_v4.pdf` (SHA-256 `0afa076da488e6a9826265debc6158dc73b4c564ecf39605acbf6e1224d40280`) at **`2026-12-27 23:50:28 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `335a323ac9025ab32c14ac395b27264b7a8121d6159bf87079960f4cfe98fb98`) — **Pending Bitcoin confirmation — submitted 2026-12-27 23:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_ising_ordered_phase_mass_gap_v4.pdf.ots` certifies `3d_ising_ordered_phase_mass_gap_v4.pdf` (SHA-256 `0afa076da488e6a9826265debc6158dc73b4c564ecf39605acbf6e1224d40280`) — **Pending Bitcoin confirmation — submitted 2026-12-27 23:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25700544
- **GitHub:** https://github.com/david44hello/paper_3d-ising-ordered-phase-mass-gap/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25700544`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d-ising-ordered-phase-mass-gap/tree/v4`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d-ising-ordered-phase-mass-gap`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d-ising-ordered-phase-mass-gap (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_ising_ordered_phase_mass_gap_v4.pdf` and `3d_ising_ordered_phase_mass_gap_v4.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
