# Cryptographic Timestamp Proof — paper_almost_symmetric_volume_rigidity (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_almost_symmetric_volume_rigidity (v1)`
- **Proof Package Generated:** `2027-01-01 02:10:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `994f4a4983536efe970dc8be317a8af9346c3038924d2bdcb4bcf60beffb094a`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 02:10:06 UTC** (signed by DigiCert, serial `0x606CBE32EEC5E181EDFCF705C9D701E8`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 02:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `almost_symmetric_volume_rigidity_v1.pdf` | 662,462 | `4f87ab93d4bd8344104b5463adc2b975f258331532909a6c8284ce254d209f0e` |
| `almost_symmetric_volume_rigidity_v1.tex` | 148,359 | `e8b021785cd7c374e7b666418d75f08fa41d656de67f3bbfadf5a4166b8c2b07` |
| `almost_symmetric_volume_rigidity_v1_source.zip` | 47,680 | `23594544013c7ef6fe5e023cf8d675d507754d011723a46c0a45e838766f9559` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `994f4a4983536efe970dc8be317a8af9346c3038924d2bdcb4bcf60beffb094a`) at **`2027-01-01 02:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `almost_symmetric_volume_rigidity_v1.pdf.tsr` certifies `almost_symmetric_volume_rigidity_v1.pdf` (SHA-256 `4f87ab93d4bd8344104b5463adc2b975f258331532909a6c8284ce254d209f0e`) at **`2027-01-01 02:10:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `994f4a4983536efe970dc8be317a8af9346c3038924d2bdcb4bcf60beffb094a`) — **Pending Bitcoin confirmation — submitted 2027-01-01 02:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `almost_symmetric_volume_rigidity_v1.pdf.ots` certifies `almost_symmetric_volume_rigidity_v1.pdf` (SHA-256 `4f87ab93d4bd8344104b5463adc2b975f258331532909a6c8284ce254d209f0e`) — **Pending Bitcoin confirmation — submitted 2027-01-01 02:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25855934
- **GitHub:** https://github.com/david44hello/paper_almost_symmetric_volume_rigidity/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25855934`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_almost_symmetric_volume_rigidity/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_almost_symmetric_volume_rigidity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_almost_symmetric_volume_rigidity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `almost_symmetric_volume_rigidity_v1.pdf` and `almost_symmetric_volume_rigidity_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
