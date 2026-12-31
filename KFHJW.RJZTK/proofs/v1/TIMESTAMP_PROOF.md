# Cryptographic Timestamp Proof — paper_marked_lengths_anosov_rigidity (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_marked_lengths_anosov_rigidity (v1)`
- **Proof Package Generated:** `2026-12-31 04:50:22 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `9c371032f8f7fbe60a6556fd14124a190b0d6b4bf64067fc5ac80ec3d1734480`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-31 04:50:16 UTC** (signed by DigiCert, serial `0x2C3E17DF11FD9B7F192215FA138B5EE2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-31 04:50 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `marked_lengths_anosov_rigidity_v1.pdf` | 1,136,230 | `5ec8aab2ca0b92ebfd783fe3f503eab89a9ac155821270d26a2ec46f7d84400d` |
| `marked_lengths_anosov_rigidity_v1.tex` | 464,452 | `26ec640694b7fa9481670cea9f836d5708f4932233c3097b0f793c79b35e3473` |
| `marked_lengths_anosov_rigidity_v1_source.zip` | 152,938 | `4f78846d4e9a2e94d33c150edc12d880a0e22c93213f78413457e4480619b0f0` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `9c371032f8f7fbe60a6556fd14124a190b0d6b4bf64067fc5ac80ec3d1734480`) at **`2026-12-31 04:50:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `marked_lengths_anosov_rigidity_v1.pdf.tsr` certifies `marked_lengths_anosov_rigidity_v1.pdf` (SHA-256 `5ec8aab2ca0b92ebfd783fe3f503eab89a9ac155821270d26a2ec46f7d84400d`) at **`2026-12-31 04:50:16 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `9c371032f8f7fbe60a6556fd14124a190b0d6b4bf64067fc5ac80ec3d1734480`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `marked_lengths_anosov_rigidity_v1.pdf.ots` certifies `marked_lengths_anosov_rigidity_v1.pdf` (SHA-256 `5ec8aab2ca0b92ebfd783fe3f503eab89a9ac155821270d26a2ec46f7d84400d`) — **Pending Bitcoin confirmation — submitted 2026-12-31 04:50 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25821089
- **GitHub:** https://github.com/david44hello/paper_marked_lengths_anosov_rigidity/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25821089`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_marked_lengths_anosov_rigidity/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_marked_lengths_anosov_rigidity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_marked_lengths_anosov_rigidity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `marked_lengths_anosov_rigidity_v1.pdf` and `marked_lengths_anosov_rigidity_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
