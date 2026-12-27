# Cryptographic Timestamp Proof — paper_coherent_phase_separation_finite_solids (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_coherent_phase_separation_finite_solids (v2)`
- **Proof Package Generated:** `2026-12-27 08:00:44 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `4c4c4f3bcab85c2ff03582366de3762221ebc2fdca5ff8069d7025e61693d9dc`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 08:00:38 UTC** (signed by DigiCert, serial `0x0928C706632B0C5DB80264C895A92EBD`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 08:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `coherent_phase_separation_in_finite_solids_v2.pdf` | 967,590 | `952e0a282d023545eb501e0ab00b06f453c82bc24911c3316253d3a18e77deaa` |
| `coherent_phase_separation_in_finite_solids_v2.tex` | 180,074 | `ff710569548e0d56c619a4b55fcffbe201913983d21e29c01cdef6a0945ed331` |
| `coherent_phase_separation_in_finite_solids_v2_source.zip` | 250,220 | `44771282051914fc89d8af094e731e67d13fe91534966997689242248b9bfdcb` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `4c4c4f3bcab85c2ff03582366de3762221ebc2fdca5ff8069d7025e61693d9dc`) at **`2026-12-27 08:00:38 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `coherent_phase_separation_in_finite_solids_v2.pdf.tsr` certifies `coherent_phase_separation_in_finite_solids_v2.pdf` (SHA-256 `952e0a282d023545eb501e0ab00b06f453c82bc24911c3316253d3a18e77deaa`) at **`2026-12-27 08:00:38 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `4c4c4f3bcab85c2ff03582366de3762221ebc2fdca5ff8069d7025e61693d9dc`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `coherent_phase_separation_in_finite_solids_v2.pdf.ots` certifies `coherent_phase_separation_in_finite_solids_v2.pdf` (SHA-256 `952e0a282d023545eb501e0ab00b06f453c82bc24911c3316253d3a18e77deaa`) — **Pending Bitcoin confirmation — submitted 2026-12-27 08:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25679121
- **GitHub:** https://github.com/david44hello/paper_coherent_phase_separation_finite_solids/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25679121`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_coherent_phase_separation_finite_solids/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_coherent_phase_separation_finite_solids`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_coherent_phase_separation_finite_solids (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `coherent_phase_separation_in_finite_solids_v2.pdf` and `coherent_phase_separation_in_finite_solids_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
