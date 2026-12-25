# Cryptographic Timestamp Proof — paper_3d-phi4-particles-plane-markov (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_3d-phi4-particles-plane-markov (v1)`
- **Proof Package Generated:** `2026-12-25 11:25:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `e3308e74e91b7ff3f53e73bab878271086e2b906997c173ace12b76bf5e9f79d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 11:25:21 UTC** (signed by DigiCert, serial `0x6C6883F9CA705B3BC32449FAD96BA618`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 11:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `3d_phi4_particles_plane_markov_v1.pdf` | 862,459 | `eb20a1fde37e1691ad4ce8ef40360798f84eddda804e5b3f54c67e83f71d4276` |
| `3d_phi4_particles_plane_markov_v1.tex` | 240,891 | `47c4ca7c2fcc16adc683fbedc6d4502b915c1db91d55264d6ee4a8eb9a7f31f6` |
| `3d_phi4_particles_plane_markov_v1_source.zip` | 74,431 | `6a5549337a4bb428ee2908b36027ba8a72ac72a6a789756ea7ddb58a7d5fa3f9` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `e3308e74e91b7ff3f53e73bab878271086e2b906997c173ace12b76bf5e9f79d`) at **`2026-12-25 11:25:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `3d_phi4_particles_plane_markov_v1.pdf.tsr` certifies `3d_phi4_particles_plane_markov_v1.pdf` (SHA-256 `eb20a1fde37e1691ad4ce8ef40360798f84eddda804e5b3f54c67e83f71d4276`) at **`2026-12-25 11:25:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `e3308e74e91b7ff3f53e73bab878271086e2b906997c173ace12b76bf5e9f79d`) — **Pending Bitcoin confirmation — submitted 2026-12-25 11:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `3d_phi4_particles_plane_markov_v1.pdf.ots` certifies `3d_phi4_particles_plane_markov_v1.pdf` (SHA-256 `eb20a1fde37e1691ad4ce8ef40360798f84eddda804e5b3f54c67e83f71d4276`) — **Pending Bitcoin confirmation — submitted 2026-12-25 11:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25626987
- **GitHub:** https://github.com/david44hello/paper_3d-phi4-particles-plane-markov/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25626987`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_3d-phi4-particles-plane-markov/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_3d-phi4-particles-plane-markov`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_3d-phi4-particles-plane-markov (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `3d_phi4_particles_plane_markov_v1.pdf` and `3d_phi4_particles_plane_markov_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
