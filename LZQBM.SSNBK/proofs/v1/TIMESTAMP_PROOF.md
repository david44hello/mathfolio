# Cryptographic Timestamp Proof — paper_collision_energy_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_collision_energy_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 01:07:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `8957c7536056c299ad4a5d77d302a265e7d1451580277f4c1e039bffd11e4955`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 01:07:07 UTC** (signed by DigiCert, serial `0x3B11E444E4556A12936E46B0807DBDDF`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 01:07 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `collision_energy_peeling_v1.pdf` | 738,651 | `b54783dfa8fa240449ee368d9c20271ec478e892b9c5ff1634ab1d68e29550aa` |
| `collision_energy_peeling_v1.tex` | 129,712 | `7f755e9cd5d52c4e88e91f3530bdaf61fbc29ecec004c73264588b60f9c45b6c` |
| `collision_energy_peeling_v1_source.zip` | 40,098 | `488d5a4fd5ba97330c18f73e0c2a3fad66fd2fcd2f681af2ff60668d1145a3a3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `8957c7536056c299ad4a5d77d302a265e7d1451580277f4c1e039bffd11e4955`) at **`2027-01-02 01:07:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `collision_energy_peeling_v1.pdf.tsr` certifies `collision_energy_peeling_v1.pdf` (SHA-256 `b54783dfa8fa240449ee368d9c20271ec478e892b9c5ff1634ab1d68e29550aa`) at **`2027-01-02 01:07:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `8957c7536056c299ad4a5d77d302a265e7d1451580277f4c1e039bffd11e4955`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:07 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `collision_energy_peeling_v1.pdf.ots` certifies `collision_energy_peeling_v1.pdf` (SHA-256 `b54783dfa8fa240449ee368d9c20271ec478e892b9c5ff1634ab1d68e29550aa`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:07 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25885401
- **GitHub:** https://github.com/david44hello/paper_collision_energy_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25885401`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_collision_energy_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_collision_energy_peeling`): `unavailable` (Best-effort ping did not complete within 6s (URLError: <urlopen error _ssl.c:984: The handshake operation timed out>))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `collision_energy_peeling_v1.pdf` and `collision_energy_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
