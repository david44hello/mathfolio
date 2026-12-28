# Cryptographic Timestamp Proof — paper_ellipsoids_beat_ball_eigenvalue_sums (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_ellipsoids_beat_ball_eigenvalue_sums (v3)`
- **Proof Package Generated:** `2026-12-28 08:25:51 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `262954a097c922b3d378999fa321d539dd1270fa7667245f294ec3d6f69f553e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-28 08:25:45 UTC** (signed by DigiCert, serial `0x11C018F125A7342DE7FEC050AA46B6C0`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-28 08:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `ellipsoids_beat_ball_eigenvalue_sums_v3.pdf` | 504,442 | `c55b893b9fc09a66afea7dadf406cd260fc020ff2298ee919e7645eccf9aaaf3` |
| `ellipsoids_beat_ball_eigenvalue_sums_v3.tex` | 95,200 | `b01be647931cfd39b61147893b934ec57764be6c6433c37c6cdcfbf91cf9b151` |
| `ellipsoids_beat_ball_eigenvalue_sums_v3_source.zip` | 34,241 | `bd1cad22b5f18fadd3ac2f1cf1b9c3f10e1d3e168e557fcca27324f6f5d8728a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `262954a097c922b3d378999fa321d539dd1270fa7667245f294ec3d6f69f553e`) at **`2026-12-28 08:25:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `ellipsoids_beat_ball_eigenvalue_sums_v3.pdf.tsr` certifies `ellipsoids_beat_ball_eigenvalue_sums_v3.pdf` (SHA-256 `c55b893b9fc09a66afea7dadf406cd260fc020ff2298ee919e7645eccf9aaaf3`) at **`2026-12-28 08:25:45 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `262954a097c922b3d378999fa321d539dd1270fa7667245f294ec3d6f69f553e`) — **Pending Bitcoin confirmation — submitted 2026-12-28 08:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `ellipsoids_beat_ball_eigenvalue_sums_v3.pdf.ots` certifies `ellipsoids_beat_ball_eigenvalue_sums_v3.pdf` (SHA-256 `c55b893b9fc09a66afea7dadf406cd260fc020ff2298ee919e7645eccf9aaaf3`) — **Pending Bitcoin confirmation — submitted 2026-12-28 08:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25708388
- **GitHub:** https://github.com/david44hello/paper_ellipsoids_beat_ball_eigenvalue_sums/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25708388`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_ellipsoids_beat_ball_eigenvalue_sums/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_ellipsoids_beat_ball_eigenvalue_sums`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `ellipsoids_beat_ball_eigenvalue_sums_v3.pdf` and `ellipsoids_beat_ball_eigenvalue_sums_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
