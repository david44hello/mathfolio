# Cryptographic Timestamp Proof — paper_almost_symmetric_volume_rigidity (v3)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_almost_symmetric_volume_rigidity (v3)`
- **Proof Package Generated:** `2027-01-01 07:10:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `d12aab4e7c25a6dd337520f221bcab9676f1036fd07849e71d948ab236b0292d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-01 07:10:07 UTC** (signed by DigiCert, serial `0xF54238EF0E0BE94F907C398F68567652`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-01 07:10 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `almost_symmetric_volume_rigidity_v3.pdf` | 824,493 | `ec4b56440abcdb0c84384049d81064746d78d1e58faa0319e13bd4f3fee727eb` |
| `almost_symmetric_volume_rigidity_v3.tex` | 228,763 | `d75617c6b629050a6a2e42a102cd4892d365eb68ecbbabb5cc46f67d91a934a7` |
| `almost_symmetric_volume_rigidity_v3_source.zip` | 72,262 | `fb90546f2e420583a2ed384107ead0a6675dc9a9441bc78a1d8b6ac7a16ba83d` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `d12aab4e7c25a6dd337520f221bcab9676f1036fd07849e71d948ab236b0292d`) at **`2027-01-01 07:10:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `almost_symmetric_volume_rigidity_v3.pdf.tsr` certifies `almost_symmetric_volume_rigidity_v3.pdf` (SHA-256 `ec4b56440abcdb0c84384049d81064746d78d1e58faa0319e13bd4f3fee727eb`) at **`2027-01-01 07:10:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `d12aab4e7c25a6dd337520f221bcab9676f1036fd07849e71d948ab236b0292d`) — **Pending Bitcoin confirmation — submitted 2027-01-01 07:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `almost_symmetric_volume_rigidity_v3.pdf.ots` certifies `almost_symmetric_volume_rigidity_v3.pdf` (SHA-256 `ec4b56440abcdb0c84384049d81064746d78d1e58faa0319e13bd4f3fee727eb`) — **Pending Bitcoin confirmation — submitted 2027-01-01 07:10 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25859674
- **GitHub:** https://github.com/david44hello/paper_almost_symmetric_volume_rigidity/tree/v3
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25859674`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_almost_symmetric_volume_rigidity/tree/v3`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_almost_symmetric_volume_rigidity`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_almost_symmetric_volume_rigidity (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `almost_symmetric_volume_rigidity_v3.pdf` and `almost_symmetric_volume_rigidity_v3.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
