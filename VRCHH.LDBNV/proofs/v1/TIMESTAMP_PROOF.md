# Cryptographic Timestamp Proof — paper_marked_length_spectrum_finiteness (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_marked_length_spectrum_finiteness (v1)`
- **Proof Package Generated:** `2026-12-30 22:20:12 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `68036396b79787e1e31e37d18bb0b9bec01643b65c8b7e0b6b8031c62a670549`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-30 22:20:06 UTC** (signed by DigiCert, serial `0x74E2A76DA7294B7A3DFEBFEC522694C3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-30 22:20 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `marked_length_spectrum_finiteness_v1.pdf` | 775,535 | `e02a11f259e8fd95a40392d94fb8cca77ea95f2eba92b0b40828d9d7c6d74f56` |
| `marked_length_spectrum_finiteness_v1.tex` | 242,358 | `8882cbf3bfea4f3ea85fe9dd8994a848f72cc2cefaeb268c928a07bac9f063da` |
| `marked_length_spectrum_finiteness_v1_source.zip` | 82,799 | `997ec7f136ee237bba2254828837eb8e271265d264038b9be6987a856856553f` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `68036396b79787e1e31e37d18bb0b9bec01643b65c8b7e0b6b8031c62a670549`) at **`2026-12-30 22:20:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `marked_length_spectrum_finiteness_v1.pdf.tsr` certifies `marked_length_spectrum_finiteness_v1.pdf` (SHA-256 `e02a11f259e8fd95a40392d94fb8cca77ea95f2eba92b0b40828d9d7c6d74f56`) at **`2026-12-30 22:20:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `68036396b79787e1e31e37d18bb0b9bec01643b65c8b7e0b6b8031c62a670549`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `marked_length_spectrum_finiteness_v1.pdf.ots` certifies `marked_length_spectrum_finiteness_v1.pdf` (SHA-256 `e02a11f259e8fd95a40392d94fb8cca77ea95f2eba92b0b40828d9d7c6d74f56`) — **Pending Bitcoin confirmation — submitted 2026-12-30 22:20 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25810739
- **GitHub:** https://github.com/david44hello/paper_marked_length_spectrum_finiteness/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25810739`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_marked_length_spectrum_finiteness/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_marked_length_spectrum_finiteness`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_marked_length_spectrum_finiteness (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `marked_length_spectrum_finiteness_v1.pdf` and `marked_length_spectrum_finiteness_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
