# Cryptographic Timestamp Proof — paper_single_axis_distal_box_characteristic (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_single_axis_distal_box_characteristic (v1)`
- **Proof Package Generated:** `2027-01-02 11:59:26 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `06eb1fe8d40bb05fa1014f9d8aa551ef9953fd283539ad4e3b58bb08b4fb0826`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 11:59:19 UTC** (signed by DigiCert, serial `0x502A3C3075933F3A568C62D85EBDA0C1`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 11:59 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `single_axis_distal_box_characteristic_v1.pdf` | 771,691 | `9363ab96e2c8f6d7d7125fa615ca14a128bb66d166d48e9337b3d1a4fd09243f` |
| `single_axis_distal_box_characteristic_v1.tex` | 181,175 | `b106b076d93df026c0ee22dfe483f3a73f6c552c7fe762d5f9216bd608e3f312` |
| `single_axis_distal_box_characteristic_v1_source.zip` | 48,827 | `42eaf56bce3fd50b4827f9c9e35faec83d812924c282fbb5299850eb6b91df89` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `06eb1fe8d40bb05fa1014f9d8aa551ef9953fd283539ad4e3b58bb08b4fb0826`) at **`2027-01-02 11:59:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `single_axis_distal_box_characteristic_v1.pdf.tsr` certifies `single_axis_distal_box_characteristic_v1.pdf` (SHA-256 `9363ab96e2c8f6d7d7125fa615ca14a128bb66d166d48e9337b3d1a4fd09243f`) at **`2027-01-02 11:59:19 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `06eb1fe8d40bb05fa1014f9d8aa551ef9953fd283539ad4e3b58bb08b4fb0826`) — **Pending Bitcoin confirmation — submitted 2027-01-02 11:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `single_axis_distal_box_characteristic_v1.pdf.ots` certifies `single_axis_distal_box_characteristic_v1.pdf` (SHA-256 `9363ab96e2c8f6d7d7125fa615ca14a128bb66d166d48e9337b3d1a4fd09243f`) — **Pending Bitcoin confirmation — submitted 2027-01-02 11:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25895860
- **GitHub:** https://github.com/david44hello/paper_single_axis_distal_box_characteristic/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25895860`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_single_axis_distal_box_characteristic/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_single_axis_distal_box_characteristic`): `unavailable` (Best-effort ping did not complete within 6s (URLError: <urlopen error _ssl.c:984: The handshake operation timed out>))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `single_axis_distal_box_characteristic_v1.pdf` and `single_axis_distal_box_characteristic_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
