# Cryptographic Timestamp Proof — paper_zero_range_fermi_gas_fermi_pressure (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_zero_range_fermi_gas_fermi_pressure (v1)`
- **Proof Package Generated:** `2026-12-29 10:26:00 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `56308dacbec216e461bc713d3f3f938cd18bead64e15834f95cac450332ce674`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-29 10:25:54 UTC** (signed by DigiCert, serial `0x0A2380DA1D040C05D6F429F794944F67`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-29 10:25 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `zero_range_fermi_gas_fermi_pressure_v1.pdf` | 588,581 | `d26f9d4c88e96524752fe09cff19b4101db82d0435e98fca5838a7333daa9b17` |
| `zero_range_fermi_gas_fermi_pressure_v1.tex` | 117,056 | `08662ad8fc78341b47e1149d43c0bcaf4c5eefda2694f22fea4569e35186689a` |
| `zero_range_fermi_gas_fermi_pressure_v1_source.zip` | 33,983 | `1a88c5b7a32af193073dcd3bf53e31bb938bc43058f6cec622cf14aa9b8dce53` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `56308dacbec216e461bc713d3f3f938cd18bead64e15834f95cac450332ce674`) at **`2026-12-29 10:25:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `zero_range_fermi_gas_fermi_pressure_v1.pdf.tsr` certifies `zero_range_fermi_gas_fermi_pressure_v1.pdf` (SHA-256 `d26f9d4c88e96524752fe09cff19b4101db82d0435e98fca5838a7333daa9b17`) at **`2026-12-29 10:25:54 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `56308dacbec216e461bc713d3f3f938cd18bead64e15834f95cac450332ce674`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `zero_range_fermi_gas_fermi_pressure_v1.pdf.ots` certifies `zero_range_fermi_gas_fermi_pressure_v1.pdf` (SHA-256 `d26f9d4c88e96524752fe09cff19b4101db82d0435e98fca5838a7333daa9b17`) — **Pending Bitcoin confirmation — submitted 2026-12-29 10:25 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25748034
- **GitHub:** https://github.com/david44hello/paper_zero_range_fermi_gas_fermi_pressure/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25748034`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_zero_range_fermi_gas_fermi_pressure/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_zero_range_fermi_gas_fermi_pressure`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_zero_range_fermi_gas_fermi_pressure (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `zero_range_fermi_gas_fermi_pressure_v1.pdf` and `zero_range_fermi_gas_fermi_pressure_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
