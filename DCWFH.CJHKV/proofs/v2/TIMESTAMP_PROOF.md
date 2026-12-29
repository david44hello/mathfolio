# Cryptographic Timestamp Proof — paper_cubic_blue_phases (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_cubic_blue_phases (v2)`
- **Proof Package Generated:** `2026-12-29 02:05:03 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `51a0e63708933b48c4c7c74fd180ed5f0eb0c4bb42c86769edc345f8deb2a6ac`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 02:04:57 UTC** (signed by DigiCert, serial `0xF27C3725345E07127D73F7530A0AF268`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 02:04 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `cubic_blue_phases_beat_one_dimensional_states_v2.pdf` | 551,248 | `428b86707bb5b7c5a908e0c4701f483d92c9921715c69fb54f5ede37265f4b8d` |
| `cubic_blue_phases_beat_one_dimensional_states_v2.tex` | 44,643 | `37c6117d48d67f22f003479494bdfdcd3e065caca73c8dc38019da7d2f406967` |
| `cubic_blue_phases_beat_one_dimensional_states_v2_source.zip` | 92,520 | `eb511d0ad796861ae7a6106e4794f3428fcb2a921e98f7d5f0f956ea8f546808` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `51a0e63708933b48c4c7c74fd180ed5f0eb0c4bb42c86769edc345f8deb2a6ac`) at **`2026-12-29 02:04:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `cubic_blue_phases_beat_one_dimensional_states_v2.pdf.tsr` certifies `cubic_blue_phases_beat_one_dimensional_states_v2.pdf` (SHA-256 `428b86707bb5b7c5a908e0c4701f483d92c9921715c69fb54f5ede37265f4b8d`) at **`2026-12-29 02:04:57 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `51a0e63708933b48c4c7c74fd180ed5f0eb0c4bb42c86769edc345f8deb2a6ac`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:04 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `cubic_blue_phases_beat_one_dimensional_states_v2.pdf.ots` certifies `cubic_blue_phases_beat_one_dimensional_states_v2.pdf` (SHA-256 `428b86707bb5b7c5a908e0c4701f483d92c9921715c69fb54f5ede37265f4b8d`) — **Pending Bitcoin confirmation — submitted 2026-12-29 02:04 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25735279
- **GitHub:** https://github.com/david44hello/paper_cubic_blue_phases/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25735279`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_cubic_blue_phases/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_cubic_blue_phases`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_cubic_blue_phases (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `cubic_blue_phases_beat_one_dimensional_states_v2.pdf` and `cubic_blue_phases_beat_one_dimensional_states_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
