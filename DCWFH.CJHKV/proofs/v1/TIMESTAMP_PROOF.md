# Cryptographic Timestamp Proof — paper_cubic_blue_phases (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cubic_blue_phases (v1)`
- **Proof Package Generated:** `2026-12-26 21:25:21 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b3b325054af11ee264ab03a400f9ee1d47b64225bfdf4decffe7a3dc9ba43b5f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-26 21:25:20 UTC** (signed by DigiCert, serial `0xB4164F9247D160CDB6F26C788D5B5C62`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-26 21:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cubic_blue_phases_beat_one_dimensional_states_v1.pdf` | 527,420 | `10ecfad13bea2e8973144c777d2edd5a9185796a526e75642acdc0ce3765a545` |
| `cubic_blue_phases_beat_one_dimensional_states_v1.tex` | 44,242 | `7e0de78f871697ac8d1717ba3aed739f1f4e34963a5ff465e2956736da9fdc60` |
| `cubic_blue_phases_beat_one_dimensional_states_v1_source.zip` | 92,416 | `d38a992c40ae39029971ef02127c3a4ec1c57a3f4c68a9e840a154abe4c67978` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b3b325054af11ee264ab03a400f9ee1d47b64225bfdf4decffe7a3dc9ba43b5f`) at **`2026-12-26 21:25:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cubic_blue_phases_beat_one_dimensional_states_v1.pdf.tsr` certifies `cubic_blue_phases_beat_one_dimensional_states_v1.pdf` (SHA-256 `10ecfad13bea2e8973144c777d2edd5a9185796a526e75642acdc0ce3765a545`) at **`2026-12-26 21:25:20 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b3b325054af11ee264ab03a400f9ee1d47b64225bfdf4decffe7a3dc9ba43b5f`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cubic_blue_phases_beat_one_dimensional_states_v1.pdf.ots` certifies `cubic_blue_phases_beat_one_dimensional_states_v1.pdf` (SHA-256 `10ecfad13bea2e8973144c777d2edd5a9185796a526e75642acdc0ce3765a545`) — **Pending Bitcoin confirmation — submitted 2026-12-26 21:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25667705
- **GitHub:** https://github.com/david44hello/paper_cubic_blue_phases/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25667705`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_cubic_blue_phases/tree/v1`): `http_520` (Best-effort ping returned HTTP 520 (non-fatal))
- **Software Heritage** (`https://github.com/david44hello/paper_cubic_blue_phases`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_cubic_blue_phases (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cubic_blue_phases_beat_one_dimensional_states_v1.pdf` and `cubic_blue_phases_beat_one_dimensional_states_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
