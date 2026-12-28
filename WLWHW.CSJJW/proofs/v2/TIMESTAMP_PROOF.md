# Cryptographic Timestamp Proof — paper_phase-separated-state-hubbard-doping-energy (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_phase-separated-state-hubbard-doping-energy (v2)`
- **Proof Package Generated:** `2026-12-24 06:30:27 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `f2af519cb0abcd18333355a97f8183c2fed83e324bea7326891b20fde78bcaf3`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 06:30:21 UTC** (signed by DigiCert, serial `0x054C8FE292FA038476CA4F09E6D39AB6`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Confirmed in Bitcoin block #981404 at 2026-12-24 06:45:38 UTC** (block hash `000000000000000000010c2365f9dd09651bb7c067893acf7008d549663de02a`; cryptographically verified merkle root)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `phase_separated_state_hubbard_doping_energy_v2.pdf` | 513,961 | `2d08c976eca23c139d48f2300a4fcd3f103bbcd67d43bd933119389c6fc2a28f` |
| `phase_separated_state_hubbard_doping_energy_v2.tex` | 69,323 | `30d2a2493733097f64ff69c104589b57b6cf06b5c10433ea47efc937bfdaffe0` |
| `phase_separated_state_hubbard_doping_energy_v2_source.zip` | 23,818 | `9900f677244933321f89c2ce6aec711b835a37e76be5fdd47182d1ecbdf3b07d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `f2af519cb0abcd18333355a97f8183c2fed83e324bea7326891b20fde78bcaf3`) at **`2026-12-24 06:30:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `phase_separated_state_hubbard_doping_energy_v2.pdf.tsr` certifies `phase_separated_state_hubbard_doping_energy_v2.pdf` (SHA-256 `2d08c976eca23c139d48f2300a4fcd3f103bbcd67d43bd933119389c6fc2a28f`) at **`2026-12-24 06:30:21 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `f2af519cb0abcd18333355a97f8183c2fed83e324bea7326891b20fde78bcaf3`) — **Confirmed in Bitcoin block #981404 at `2026-12-24 06:45:38 UTC`** (block `000000000000000000010c2365f9dd09651bb7c067893acf7008d549663de02a`).
- **OpenTimestamps (`.ots`):** `phase_separated_state_hubbard_doping_energy_v2.pdf.ots` certifies `phase_separated_state_hubbard_doping_energy_v2.pdf` (SHA-256 `2d08c976eca23c139d48f2300a4fcd3f103bbcd67d43bd933119389c6fc2a28f`) — **Confirmed in Bitcoin block #981404 at `2026-12-24 06:45:38 UTC`** (block `000000000000000000010c2365f9dd09651bb7c067893acf7008d549663de02a`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25587410
- **GitHub:** https://github.com/david44hello/paper_phase-separated-state-hubbard-doping-energy/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25587410`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_phase-separated-state-hubbard-doping-energy/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_phase-separated-state-hubbard-doping-energy`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_phase-separated-state-hubbard-doping-energy (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `phase_separated_state_hubbard_doping_energy_v2.pdf` and `phase_separated_state_hubbard_doping_energy_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
