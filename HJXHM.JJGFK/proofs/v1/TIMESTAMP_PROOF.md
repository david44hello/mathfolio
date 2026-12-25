# Cryptographic Timestamp Proof — paper_3d_pipe_poiseuille_stability (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d_pipe_poiseuille_stability (v1)`
- **Proof Package Generated:** `2026-12-25 19:53:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `510530bba1b56104544f4384bd5c58d47187f932a33747927b065d0d41363ef9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 19:53:04 UTC** (signed by DigiCert, serial `0x8818C3B1C681F31C8E6433B2BD896CD1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 19:53 UTC** (3 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_pipe_poiseuille_stability_v1.pdf` | 708,883 | `398835a368d68869b0bd316be57b085a864d8281ff20872449e1b38a4fd62c1c` |
| `3d_pipe_poiseuille_stability_v1.tex` | 190,009 | `90e3eb11570cbab29a3e283a66e7316d3298e1396f218e0fb572a3c4218b69f9` |
| `3d_pipe_poiseuille_stability_v1_source.zip` | 48,279 | `9681e9f3f7c501384b09eccf6495444d88741579f7770d5d7f1e339b51fe1499` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `510530bba1b56104544f4384bd5c58d47187f932a33747927b065d0d41363ef9`) at **`2026-12-25 19:53:04 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_pipe_poiseuille_stability_v1.pdf.tsr` certifies `3d_pipe_poiseuille_stability_v1.pdf` (SHA-256 `398835a368d68869b0bd316be57b085a864d8281ff20872449e1b38a4fd62c1c`) at **`2026-12-25 19:53:04 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `510530bba1b56104544f4384bd5c58d47187f932a33747927b065d0d41363ef9`) — **Pending Bitcoin confirmation — submitted 2026-12-25 19:53 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_pipe_poiseuille_stability_v1.pdf.ots` certifies `3d_pipe_poiseuille_stability_v1.pdf` (SHA-256 `398835a368d68869b0bd316be57b085a864d8281ff20872449e1b38a4fd62c1c`) — **Pending Bitcoin confirmation — submitted 2026-12-25 19:53 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25639317
- **GitHub:** https://github.com/david44hello/paper_3d_pipe_poiseuille_stability/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25639317`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d_pipe_poiseuille_stability/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d_pipe_poiseuille_stability`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d_pipe_poiseuille_stability (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_pipe_poiseuille_stability_v1.pdf` and `3d_pipe_poiseuille_stability_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
