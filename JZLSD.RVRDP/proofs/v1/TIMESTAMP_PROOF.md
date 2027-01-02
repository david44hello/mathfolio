# Cryptographic Timestamp Proof — paper_spherical_shell_peeling (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_spherical_shell_peeling (v1)`
- **Proof Package Generated:** `2027-01-02 09:43:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `a43c09f055699eab6e7b068179b49212aa907f1af995f9c7373fcc7e4a00397d`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 09:43:07 UTC** (signed by DigiCert, serial `0xAE5CA06D395C7127B7754F39ED126556`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 09:43 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `spherical_shell_peeling_v1.pdf` | 692,230 | `533007f42416750ae8ad2586b49479069e3c2eb4175f47b43ce47295856bc6ab` |
| `spherical_shell_peeling_v1.tex` | 114,876 | `e08d7984c41aa99cabe6a590023874f197486fd8a42c112cc12a4c47aa144617` |
| `spherical_shell_peeling_v1_source.zip` | 34,731 | `258cf1785cbfeb9dcac7e5250e7551ede41aedb2de966ea06aeb1f5383fa3a4a` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `a43c09f055699eab6e7b068179b49212aa907f1af995f9c7373fcc7e4a00397d`) at **`2027-01-02 09:43:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `spherical_shell_peeling_v1.pdf.tsr` certifies `spherical_shell_peeling_v1.pdf` (SHA-256 `533007f42416750ae8ad2586b49479069e3c2eb4175f47b43ce47295856bc6ab`) at **`2027-01-02 09:43:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `a43c09f055699eab6e7b068179b49212aa907f1af995f9c7373fcc7e4a00397d`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:43 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `spherical_shell_peeling_v1.pdf.ots` certifies `spherical_shell_peeling_v1.pdf` (SHA-256 `533007f42416750ae8ad2586b49479069e3c2eb4175f47b43ce47295856bc6ab`) — **Pending Bitcoin confirmation — submitted 2027-01-02 09:43 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25893628
- **GitHub:** https://github.com/david44hello/paper_spherical_shell_peeling/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25893628`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_spherical_shell_peeling/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_spherical_shell_peeling`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_spherical_shell_peeling (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `spherical_shell_peeling_v1.pdf` and `spherical_shell_peeling_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
