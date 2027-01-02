# Cryptographic Timestamp Proof — paper_commutator_entropy_ergodic_averages (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_commutator_entropy_ergodic_averages (v1)`
- **Proof Package Generated:** `2027-01-02 04:31:19 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d1426df51349567aab85f61f11536d762d377c825cc5d294eddf85f92f47198a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 04:31:09 UTC** (signed by DigiCert, serial `0x27680870478633AF0CE7FA65DEF4649B`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 04:31 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `commutator_entropy_ergodic_averages_v1.pdf` | 722,418 | `8e5c7e4be55cd73ae04e34b6b3f57cd615cdeb7553ba1218601e6f29b06268ea` |
| `commutator_entropy_ergodic_averages_v1.tex` | 197,890 | `a5cb132922c4109393e5f0e4c3cfe98a091be2a74188fd968ea353f2117e9b2a` |
| `commutator_entropy_ergodic_averages_v1_source.zip` | 66,313 | `60922c91cbf1761b61354241b11735ebdea5b58205e155c1b84e28f367b028d9` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d1426df51349567aab85f61f11536d762d377c825cc5d294eddf85f92f47198a`) at **`2027-01-02 04:31:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `commutator_entropy_ergodic_averages_v1.pdf.tsr` certifies `commutator_entropy_ergodic_averages_v1.pdf` (SHA-256 `8e5c7e4be55cd73ae04e34b6b3f57cd615cdeb7553ba1218601e6f29b06268ea`) at **`2027-01-02 04:31:09 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d1426df51349567aab85f61f11536d762d377c825cc5d294eddf85f92f47198a`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `commutator_entropy_ergodic_averages_v1.pdf.ots` certifies `commutator_entropy_ergodic_averages_v1.pdf` (SHA-256 `8e5c7e4be55cd73ae04e34b6b3f57cd615cdeb7553ba1218601e6f29b06268ea`) — **Pending Bitcoin confirmation — submitted 2027-01-02 04:31 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25888552
- **GitHub:** https://github.com/david44hello/paper_commutator_entropy_ergodic_averages/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25888552`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_commutator_entropy_ergodic_averages/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_commutator_entropy_ergodic_averages`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_commutator_entropy_ergodic_averages (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `commutator_entropy_ergodic_averages_v1.pdf` and `commutator_entropy_ergodic_averages_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
