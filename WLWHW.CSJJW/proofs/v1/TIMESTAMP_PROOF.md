# Cryptographic Timestamp Proof — paper_phase-separated-state-hubbard-doping-energy (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_phase-separated-state-hubbard-doping-energy (v1)`
- **Proof Package Generated:** `2026-12-23 22:00:19 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8aad4b2be9bbbc8ea8f1048dba02461e5d9339eadaa4a0f594107e628b6ec05c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-23 22:00:16 UTC** (signed by DigiCert, serial `0xB9013370800A468F457491E67DA64207`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-23 22:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `phase_separated_state_hubbard_doping_energy_v1.pdf` | 490,159 | `c3f5582880cc99946d28aa1d75d1af2776b51c0ecde3e05527cd0a564c3185c8` |
| `phase_separated_state_hubbard_doping_energy_v1.tex` | 68,890 | `478935b44ab7202a46bf11d66d60c75e8d0795abf0d3e7927ed9a6c2890767d3` |
| `phase_separated_state_hubbard_doping_energy_v1_source.zip` | 23,718 | `0cc488fb9aaa70916ecc22039f1071771f804eb17b7d8b6faf8928aed952b337` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8aad4b2be9bbbc8ea8f1048dba02461e5d9339eadaa4a0f594107e628b6ec05c`) at **`2026-12-23 22:00:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `phase_separated_state_hubbard_doping_energy_v1.pdf.tsr` certifies `phase_separated_state_hubbard_doping_energy_v1.pdf` (SHA-256 `c3f5582880cc99946d28aa1d75d1af2776b51c0ecde3e05527cd0a564c3185c8`) at **`2026-12-23 22:00:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8aad4b2be9bbbc8ea8f1048dba02461e5d9339eadaa4a0f594107e628b6ec05c`) — **Pending Bitcoin confirmation — submitted 2026-12-23 22:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `phase_separated_state_hubbard_doping_energy_v1.pdf.ots` certifies `phase_separated_state_hubbard_doping_energy_v1.pdf` (SHA-256 `c3f5582880cc99946d28aa1d75d1af2776b51c0ecde3e05527cd0a564c3185c8`) — **Pending Bitcoin confirmation — submitted 2026-12-23 22:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25581878
- **GitHub:** https://github.com/david44hello/paper_phase-separated-state-hubbard-doping-energy/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25581878`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_phase-separated-state-hubbard-doping-energy/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_phase-separated-state-hubbard-doping-energy`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_phase-separated-state-hubbard-doping-energy (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `phase_separated_state_hubbard_doping_energy_v1.pdf` and `phase_separated_state_hubbard_doping_energy_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
