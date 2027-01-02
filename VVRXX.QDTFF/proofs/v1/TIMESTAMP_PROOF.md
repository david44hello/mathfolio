# Cryptographic Timestamp Proof — paper_sated_box_splitting_uniform_ww (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_sated_box_splitting_uniform_ww (v1)`
- **Proof Package Generated:** `2027-01-02 01:52:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3be4200f08c19b13beceac25a1483f5fc4ed3f0022322cff511393be80b6b89e`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 01:52:07 UTC** (signed by DigiCert, serial `0x777234ED13B4C5ED6179B9D6D3BA174F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 01:52 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `sated_box_splitting_uniform_ww_v1.pdf` | 740,164 | `2683898ba758942af97dc913c033e99e441b9ed261f7ce64c8ade54d5b9897c7` |
| `sated_box_splitting_uniform_ww_v1.tex` | 152,496 | `ee3aeeba61960c430f3b0063be85b29496363ed5035864176a167d70ccc414d7` |
| `sated_box_splitting_uniform_ww_v1_source.zip` | 44,625 | `92ec97f2c251cb8c8f47fd372d846409c2110691cc93f909003119eef6be369b` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3be4200f08c19b13beceac25a1483f5fc4ed3f0022322cff511393be80b6b89e`) at **`2027-01-02 01:52:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `sated_box_splitting_uniform_ww_v1.pdf.tsr` certifies `sated_box_splitting_uniform_ww_v1.pdf` (SHA-256 `2683898ba758942af97dc913c033e99e441b9ed261f7ce64c8ade54d5b9897c7`) at **`2027-01-02 01:52:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3be4200f08c19b13beceac25a1483f5fc4ed3f0022322cff511393be80b6b89e`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:52 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `sated_box_splitting_uniform_ww_v1.pdf.ots` certifies `sated_box_splitting_uniform_ww_v1.pdf` (SHA-256 `2683898ba758942af97dc913c033e99e441b9ed261f7ce64c8ade54d5b9897c7`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:52 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886493
- **GitHub:** https://github.com/david44hello/paper_sated_box_splitting_uniform_ww/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886493`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_sated_box_splitting_uniform_ww/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_sated_box_splitting_uniform_ww`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_sated_box_splitting_uniform_ww (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `sated_box_splitting_uniform_ww_v1.pdf` and `sated_box_splitting_uniform_ww_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
