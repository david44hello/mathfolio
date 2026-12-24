# Cryptographic Timestamp Proof — paper_hubbard-model-phase-separation-from-zero-doping (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_hubbard-model-phase-separation-from-zero-doping (v1)`
- **Proof Package Generated:** `2026-12-24 12:06:17 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `0ebda65985739b303cc417160c44d2a2bdd9e92aebc4699790640d03192d3da4`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 12:06:11 UTC** (signed by DigiCert, serial `0x45AFE76F64CA96FF502CD3C6B957C9C2`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 12:06 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `hubbard_model_undoped_and_hole_rich_v1.pdf` | 608,965 | `487454da0ce33df786d99ce62e77909c3f18ee4f085dd73927dcd9b91fef7460` |
| `hubbard_model_undoped_and_hole_rich_v1.tex` | 115,188 | `e48861e1292210afff1652c5469d5515b295fdb0e382d0ede95776bfd79eedb5` |
| `hubbard_model_undoped_and_hole_rich_v1_source.zip` | 36,549 | `92ae3a1db99567a0437873c85d2156088743c40449790afce699f7fa890660d8` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `0ebda65985739b303cc417160c44d2a2bdd9e92aebc4699790640d03192d3da4`) at **`2026-12-24 12:06:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `hubbard_model_undoped_and_hole_rich_v1.pdf.tsr` certifies `hubbard_model_undoped_and_hole_rich_v1.pdf` (SHA-256 `487454da0ce33df786d99ce62e77909c3f18ee4f085dd73927dcd9b91fef7460`) at **`2026-12-24 12:06:11 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `0ebda65985739b303cc417160c44d2a2bdd9e92aebc4699790640d03192d3da4`) — **Pending Bitcoin confirmation — submitted 2026-12-24 12:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `hubbard_model_undoped_and_hole_rich_v1.pdf.ots` certifies `hubbard_model_undoped_and_hole_rich_v1.pdf` (SHA-256 `487454da0ce33df786d99ce62e77909c3f18ee4f085dd73927dcd9b91fef7460`) — **Pending Bitcoin confirmation — submitted 2026-12-24 12:06 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25599282
- **GitHub:** https://github.com/david44hello/paper_hubbard-model-phase-separation-from-zero-doping/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25599282`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_hubbard-model-phase-separation-from-zero-doping/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_hubbard-model-phase-separation-from-zero-doping`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_hubbard-model-phase-separation-from-zero-doping (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `hubbard_model_undoped_and_hole_rich_v1.pdf` and `hubbard_model_undoped_and_hole_rich_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
