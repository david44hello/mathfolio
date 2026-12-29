# Cryptographic Timestamp Proof — paper_lebesgue_spectral_multiplicity (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_lebesgue_spectral_multiplicity (v1)`
- **Proof Package Generated:** `2026-12-29 05:00:30 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `b0fecc1d7c3ac088935e6101e44582e3efb355ac9ce6239a3fb94133111e1bb9`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 05:00:24 UTC** (signed by DigiCert, serial `0xB69D4561944C412BB25F1480DBEC8F75`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 05:00 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `lebesgue_spectral_multiplicity_v1.pdf` | 415,902 | `550d5b0ea9ef59448c7f77cbfc26cd4ed633a5d124f47c7b9dea3f92e29974f9` |
| `lebesgue_spectral_multiplicity_v1.tex` | 36,957 | `889f2ba2a26c833cc13a98689d6cc25781205fb013b52df9b8a226968528e5a9` |
| `lebesgue_spectral_multiplicity_v1_source.zip` | 13,573 | `fb0914a1732ebc3042451827c4b209a9d6815de2bca551cf694ea63607f960de` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `b0fecc1d7c3ac088935e6101e44582e3efb355ac9ce6239a3fb94133111e1bb9`) at **`2026-12-29 05:00:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `lebesgue_spectral_multiplicity_v1.pdf.tsr` certifies `lebesgue_spectral_multiplicity_v1.pdf` (SHA-256 `550d5b0ea9ef59448c7f77cbfc26cd4ed633a5d124f47c7b9dea3f92e29974f9`) at **`2026-12-29 05:00:24 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `b0fecc1d7c3ac088935e6101e44582e3efb355ac9ce6239a3fb94133111e1bb9`) — **Pending Bitcoin confirmation — submitted 2026-12-29 05:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `lebesgue_spectral_multiplicity_v1.pdf.ots` certifies `lebesgue_spectral_multiplicity_v1.pdf` (SHA-256 `550d5b0ea9ef59448c7f77cbfc26cd4ed633a5d124f47c7b9dea3f92e29974f9`) — **Pending Bitcoin confirmation — submitted 2026-12-29 05:00 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25738830
- **GitHub:** https://github.com/david44hello/paper_lebesgue_spectral_multiplicity/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25738830`): `rate_limited` (Best-effort ping returned HTTP 429 (non-fatal))
- **Wayback Machine** (`https://github.com/david44hello/paper_lebesgue_spectral_multiplicity/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_lebesgue_spectral_multiplicity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_lebesgue_spectral_multiplicity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `lebesgue_spectral_multiplicity_v1.pdf` and `lebesgue_spectral_multiplicity_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
