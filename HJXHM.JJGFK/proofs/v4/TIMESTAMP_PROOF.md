# Cryptographic Timestamp Proof — paper_3d_pipe_poiseuille_stability (v4)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d_pipe_poiseuille_stability (v4)`
- **Proof Package Generated:** `2026-12-28 11:01:42 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `21a008507f7dd17fbca8595f2432d0777aed84471bdc938a4c12296990e2759c`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 11:01:35 UTC** (signed by DigiCert, serial `0xBA605DA75B2396F11C3082E436195806`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 11:01 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_pipe_poiseuille_stability_v4.pdf` | 964,973 | `3147fb63a592873ad140e61a5fafe8e5da63457f71007f511f591bb94ebcce2f` |
| `3d_pipe_poiseuille_stability_v4.tex` | 249,211 | `7805d479baf0a6a2a510661ca5edbe418c8b02c17ddd22ca08e8e956e3e5ab2f` |
| `3d_pipe_poiseuille_stability_v4_source.zip` | 224,177 | `37ae1238039feb8e39b8d87e9dff073171d7e9708fcee095bdb824552a800d6c` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `21a008507f7dd17fbca8595f2432d0777aed84471bdc938a4c12296990e2759c`) at **`2026-12-28 11:01:35 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_pipe_poiseuille_stability_v4.pdf.tsr` certifies `3d_pipe_poiseuille_stability_v4.pdf` (SHA-256 `3147fb63a592873ad140e61a5fafe8e5da63457f71007f511f591bb94ebcce2f`) at **`2026-12-28 11:01:35 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `21a008507f7dd17fbca8595f2432d0777aed84471bdc938a4c12296990e2759c`) — **Pending Bitcoin confirmation — submitted 2026-12-28 11:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_pipe_poiseuille_stability_v4.pdf.ots` certifies `3d_pipe_poiseuille_stability_v4.pdf` (SHA-256 `3147fb63a592873ad140e61a5fafe8e5da63457f71007f511f591bb94ebcce2f`) — **Pending Bitcoin confirmation — submitted 2026-12-28 11:01 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25713323
- **GitHub:** https://github.com/david44hello/paper_3d_pipe_poiseuille_stability/tree/v4
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25713323`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d_pipe_poiseuille_stability/tree/v4`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d_pipe_poiseuille_stability`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_pipe_poiseuille_stability_v4.pdf` and `3d_pipe_poiseuille_stability_v4.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
