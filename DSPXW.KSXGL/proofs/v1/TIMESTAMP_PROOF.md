# Cryptographic Timestamp Proof — paper_hubbard-model-exact-phase-separation (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-exact-phase-separation (v1)`
- **Proof Package Generated:** `2026-12-24 10:30:18 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `098418ce75bad9df95cb03a0c154622e124ab6cec73f943681417ac5d8954133`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 10:30:11 UTC** (signed by DigiCert, serial `0x0906155FE202B355D5C621E688CC75B6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 10:30 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_two_phases_v1.pdf` | 571,825 | `1e256188fcefaed5bc236bb5fbe6a736468194e240830734901df10cfbd9c63e` |
| `hubbard_model_two_phases_v1.tex` | 104,651 | `ff92e0dbf134d89ca7161528361cdfb763f11d367591ff1eab0a7c5afcaf8f54` |
| `hubbard_model_two_phases_v1_source.zip` | 33,171 | `4a483b6cf0f5fad499a2489b0d4d14f6207b868fdc594d00565d9b399c49caa3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `098418ce75bad9df95cb03a0c154622e124ab6cec73f943681417ac5d8954133`) at **`2026-12-24 10:30:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_two_phases_v1.pdf.tsr` certifies `hubbard_model_two_phases_v1.pdf` (SHA-256 `1e256188fcefaed5bc236bb5fbe6a736468194e240830734901df10cfbd9c63e`) at **`2026-12-24 10:30:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `098418ce75bad9df95cb03a0c154622e124ab6cec73f943681417ac5d8954133`) — **Pending Bitcoin confirmation — submitted 2026-12-24 10:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_two_phases_v1.pdf.ots` certifies `hubbard_model_two_phases_v1.pdf` (SHA-256 `1e256188fcefaed5bc236bb5fbe6a736468194e240830734901df10cfbd9c63e`) — **Pending Bitcoin confirmation — submitted 2026-12-24 10:30 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25595983
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-exact-phase-separation/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25595983`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-exact-phase-separation/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-exact-phase-separation`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_two_phases_v1.pdf` and `hubbard_model_two_phases_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
