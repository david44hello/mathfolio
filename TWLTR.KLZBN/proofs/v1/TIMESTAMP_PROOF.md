# Cryptographic Timestamp Proof — paper_lattice-ising-analytic-correlation-length (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_lattice-ising-analytic-correlation-length (v1)`
- **Proof Package Generated:** `2026-12-25 13:59:13 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `3406528248ddd305f130209fad26e42bb9c91007d6a458ae3193d70f19ed8370`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2026-12-25 13:59:07 UTC** (signed by DigiCert, serial `0x389DC3B2D342CC59C6E866E56B1EB295`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2026-12-25 13:59 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `lattice_ising_analytic_correlation_length_v1.pdf` | 564,403 | `54625ce34f40926932f45b0573eb7c58264d38db3d9f5801aeb1ff0b6cd5f244` |
| `lattice_ising_analytic_correlation_length_v1.tex` | 94,211 | `c82ac0bdc5ca7ce19290f0cfa2783d4cca7b1735fb89bcd8c075fef28df637f8` |
| `lattice_ising_analytic_correlation_length_v1_source.zip` | 30,218 | `3419b3e8d644e0646ed72a9dd1ffbf4fbfdfe3db782695f68e11ed1918056cc9` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `3406528248ddd305f130209fad26e42bb9c91007d6a458ae3193d70f19ed8370`) at **`2026-12-25 13:59:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `lattice_ising_analytic_correlation_length_v1.pdf.tsr` certifies `lattice_ising_analytic_correlation_length_v1.pdf` (SHA-256 `54625ce34f40926932f45b0573eb7c58264d38db3d9f5801aeb1ff0b6cd5f244`) at **`2026-12-25 13:59:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `3406528248ddd305f130209fad26e42bb9c91007d6a458ae3193d70f19ed8370`) — **Pending Bitcoin confirmation — submitted 2026-12-25 13:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `lattice_ising_analytic_correlation_length_v1.pdf.ots` certifies `lattice_ising_analytic_correlation_length_v1.pdf` (SHA-256 `54625ce34f40926932f45b0573eb7c58264d38db3d9f5801aeb1ff0b6cd5f244`) — **Pending Bitcoin confirmation — submitted 2026-12-25 13:59 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25631545
- **GitHub:** https://github.com/david44hello/paper_lattice-ising-analytic-correlation-length/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25631545`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_lattice-ising-analytic-correlation-length/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_lattice-ising-analytic-correlation-length`): `accepted` -> https://archive.softwareheritage.org/browse/origin/directory/?origin_url=https%3A%2F%2Fgithub.com%2Fdavid44hello%2Fpaper_lattice-ising-analytic-correlation-length (Save request status: accepted)

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `lattice_ising_analytic_correlation_length_v1.pdf` and `lattice_ising_analytic_correlation_length_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
