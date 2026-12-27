# Cryptographic Timestamp Proof — paper_least_energy_and_dissipation_at_given_impulse (v2)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_least_energy_and_dissipation_at_given_impulse (v2)`
- **Proof Package Generated:** `2026-12-27 20:15:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `197ed28b64b971873b8f79d0e1947b4b8f8b68aca33b2810fa0fdc514ade6194`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-27 20:15:24 UTC** (signed by DigiCert, serial `0xE2B0A95C2F40808550C521E0850EA979`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-27 20:15 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `least_energy_and_dissipation_at_given_impulse_v2.pdf` | 689,278 | `cdea3d840b04311978481360b69dc91a00cab032f5a771ab2f3bfa6b6ee50f7a` |
| `least_energy_and_dissipation_at_given_impulse_v2.tex` | 116,474 | `2db8facb61db6c6576b0794f24c513c5d6c5b6c791c2209b0af0d2000a145bf3` |
| `least_energy_and_dissipation_at_given_impulse_v2_source.zip` | 100,060 | `4174814c555e4e06fc2d9ec3ba7e1d68dd73d1d66235bfc4539e15655c0fea14` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `197ed28b64b971873b8f79d0e1947b4b8f8b68aca33b2810fa0fdc514ade6194`) at **`2026-12-27 20:15:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `least_energy_and_dissipation_at_given_impulse_v2.pdf.tsr` certifies `least_energy_and_dissipation_at_given_impulse_v2.pdf` (SHA-256 `cdea3d840b04311978481360b69dc91a00cab032f5a771ab2f3bfa6b6ee50f7a`) at **`2026-12-27 20:15:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `197ed28b64b971873b8f79d0e1947b4b8f8b68aca33b2810fa0fdc514ade6194`) — **Pending Bitcoin confirmation — submitted 2026-12-27 20:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `least_energy_and_dissipation_at_given_impulse_v2.pdf.ots` certifies `least_energy_and_dissipation_at_given_impulse_v2.pdf` (SHA-256 `cdea3d840b04311978481360b69dc91a00cab032f5a771ab2f3bfa6b6ee50f7a`) — **Pending Bitcoin confirmation — submitted 2026-12-27 20:15 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25696674
- **GitHub:** https://github.com/david44hello/paper_least_energy_and_dissipation_at_given_impulse/tree/v2
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25696674`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_least_energy_and_dissipation_at_given_impulse/tree/v2`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_least_energy_and_dissipation_at_given_impulse`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_least_energy_and_dissipation_at_given_impulse (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `least_energy_and_dissipation_at_given_impulse_v2.pdf` and `least_energy_and_dissipation_at_given_impulse_v2.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
