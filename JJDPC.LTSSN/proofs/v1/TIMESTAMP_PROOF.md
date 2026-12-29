# Cryptographic Timestamp Proof — paper_polynomial_hamiltonian_instability (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_polynomial_hamiltonian_instability (v1)`
- **Proof Package Generated:** `2026-12-29 10:36:05 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d5db22ea5622b5d3715cfbe64960c540da2105a53658e677b9a01ad376680118`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 10:35:59 UTC** (signed by DigiCert, serial `0x8DCBD226F694A38A7886196559AF88DA`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 10:36 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `polynomial_hamiltonian_instability_v1.pdf` | 385,603 | `2666cebdf6565108c2000184799fc279b167ddc7efcf7537fea944d64cf91e70` |
| `polynomial_hamiltonian_instability_v1.tex` | 34,470 | `e895ed20bb15665d8f0696a2986cc445641a64a7e356201d75bfd345f7a14545` |
| `polynomial_hamiltonian_instability_v1_source.zip` | 13,466 | `a1c2938e996d1becbff192807d43dd05c65422f2623a08a2ef2766665d8d6da3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d5db22ea5622b5d3715cfbe64960c540da2105a53658e677b9a01ad376680118`) at **`2026-12-29 10:35:59 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `polynomial_hamiltonian_instability_v1.pdf.tsr` certifies `polynomial_hamiltonian_instability_v1.pdf` (SHA-256 `2666cebdf6565108c2000184799fc279b167ddc7efcf7537fea944d64cf91e70`) at **`2026-12-29 10:35:59 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d5db22ea5622b5d3715cfbe64960c540da2105a53658e677b9a01ad376680118`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `polynomial_hamiltonian_instability_v1.pdf.ots` certifies `polynomial_hamiltonian_instability_v1.pdf` (SHA-256 `2666cebdf6565108c2000184799fc279b167ddc7efcf7537fea944d64cf91e70`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:36 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25748217
- **GitHub:** https://github.com/david44hello/paper_polynomial_hamiltonian_instability/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25748217`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_polynomial_hamiltonian_instability/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_polynomial_hamiltonian_instability`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_polynomial_hamiltonian_instability (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `polynomial_hamiltonian_instability_v1.pdf` and `polynomial_hamiltonian_instability_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
