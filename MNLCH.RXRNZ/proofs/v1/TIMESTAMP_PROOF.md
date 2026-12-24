# Cryptographic Timestamp Proof — paper_mott-insulator-light-doping-two-phases-triangular-lattice (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_mott-insulator-light-doping-two-phases-triangular-lattice (v1)`
- **Proof Package Generated:** `2026-12-24 19:05:18 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `6e09e7a9386eaad9276909d1c5cfe15f6b2331645f5ff8182eaa7faa2945e66f`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-24 19:05:12 UTC** (signed by DigiCert, serial `0xCBCB99CFDF55B0519ABDD8434AC904A3`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-24 19:05 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `mott_insulator_light_doping_two_phases_triangular_lattice_v1.pdf` | 794,479 | `dba2f3e70669179b63ec21b84bd0166f736838159cd3cacc5846716fb2656ee2` |
| `mott_insulator_light_doping_two_phases_triangular_lattice_v1.tex` | 223,184 | `110407f736d168eda445e1aa2f77775af46fd7930127fe89675c38a77eac5b5a` |
| `mott_insulator_light_doping_two_phases_triangular_lattice_v1_source.zip` | 68,625 | `a2eb2976fe28b5a727b92f299edf9055ecef1eb6d4637b207ecfa30e5c1305e3` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `6e09e7a9386eaad9276909d1c5cfe15f6b2331645f5ff8182eaa7faa2945e66f`) at **`2026-12-24 19:05:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `mott_insulator_light_doping_two_phases_triangular_lattice_v1.pdf.tsr` certifies `mott_insulator_light_doping_two_phases_triangular_lattice_v1.pdf` (SHA-256 `dba2f3e70669179b63ec21b84bd0166f736838159cd3cacc5846716fb2656ee2`) at **`2026-12-24 19:05:12 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `6e09e7a9386eaad9276909d1c5cfe15f6b2331645f5ff8182eaa7faa2945e66f`) — **Pending Bitcoin confirmation — submitted 2026-12-24 19:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `mott_insulator_light_doping_two_phases_triangular_lattice_v1.pdf.ots` certifies `mott_insulator_light_doping_two_phases_triangular_lattice_v1.pdf` (SHA-256 `dba2f3e70669179b63ec21b84bd0166f736838159cd3cacc5846716fb2656ee2`) — **Pending Bitcoin confirmation — submitted 2026-12-24 19:05 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://zenodo.org/records/25611602
- **GitHub:** https://github.com/david44hello/paper_mott-insulator-light-doping-two-phases-triangular-lattice/tree/v1
- **Wayback Machine** (`https://zenodo.org/records/25611602`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_mott-insulator-light-doping-two-phases-triangular-lattice/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_mott-insulator-light-doping-two-phases-triangular-lattice`): `unavailable` (Best-effort ping did not complete within 6s (URLError: <urlopen error _ssl.c:984: The handshake operation timed out>))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `mott_insulator_light_doping_two_phases_triangular_lattice_v1.pdf` and `mott_insulator_light_doping_two_phases_triangular_lattice_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
