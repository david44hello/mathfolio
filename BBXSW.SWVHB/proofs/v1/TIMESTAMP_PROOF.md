# Cryptographic Timestamp Proof — paper_marked_length_spectrum_laplace_eigenvalues (v1)

This document certifies the exact cryptographic SHA-256 fingerprint(s) of the artifact(s) listed below
at the stated UTC time(s), using zero-trust, independently verifiable third-party timestamping protocols.
Only 32-byte SHA-256 hashes left the author's workstation to obtain these proofs.

## Timestamp Status at a Glance
- **Certified Artifact / Version:** `paper_marked_length_spectrum_laplace_eigenvalues (v1)`
- **Proof Package Generated:** `2027-01-02 01:48:14 UTC`
- **Manifest (`SHA256SUMS.txt`) SHA-256:** `cdc64bc5fd92357789ac020350bf399a82117f4d9e43b66faf08f55ab3175dcb`
- **RFC 3161 Trusted Timestamp (Instant UTC):** **VERIFIED — 2027-01-02 01:48:06 UTC** (signed by DigiCert, serial `0x08ECAE0D6C7E9891DC85D854E0601A2F`; verified locally with OpenSSL against system CA root bundle)
- **OpenTimestamps (Bitcoin Blockchain):** **Pending Bitcoin confirmation — submitted 2027-01-02 01:48 UTC** (4 public Bitcoin calendar(s) committed; Bitcoin block inclusion typically completes in 1–2 hours; not yet Bitcoin-confirmed)

## Certified Files & Exact SHA-256 Fingerprints
| File | Size (bytes) | SHA-256 |
|---|---:|---|
| `marked_length_spectrum_laplace_eigenvalues_v1.pdf` | 450,950 | `99c658897eb53bc386b19c08724686c16a463d65334bf9ee4d3255d6ccad0fd1` |
| `marked_length_spectrum_laplace_eigenvalues_v1.tex` | 45,283 | `169e87d94907f8c7c92e473b8a8edc4e1b3f52ec16abcc2f18b4d72d55a8f81e` |
| `marked_length_spectrum_laplace_eigenvalues_v1_source.zip` | 15,522 | `23c8aa386069b522a56ae718a20be45faccf3806477017e11ee12316117b7e05` |

## Cryptographic Proof Files in This Folder
- **RFC 3161 (`.tsr`):** `SHA256SUMS.txt.tsr` certifies `SHA256SUMS.txt` (SHA-256 `cdc64bc5fd92357789ac020350bf399a82117f4d9e43b66faf08f55ab3175dcb`) at **`2027-01-02 01:48:06 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **RFC 3161 (`.tsr`):** `marked_length_spectrum_laplace_eigenvalues_v1.pdf.tsr` certifies `marked_length_spectrum_laplace_eigenvalues_v1.pdf` (SHA-256 `99c658897eb53bc386b19c08724686c16a463d65334bf9ee4d3255d6ccad0fd1`) at **`2027-01-02 01:48:07 UTC`** via DigiCert (`http://timestamp.digicert.com`), status: **VERIFIED**.
- **OpenTimestamps (`.ots`):** `SHA256SUMS.txt.ots` certifies `SHA256SUMS.txt` (SHA-256 `cdc64bc5fd92357789ac020350bf399a82117f4d9e43b66faf08f55ab3175dcb`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:48 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).
- **OpenTimestamps (`.ots`):** `marked_length_spectrum_laplace_eigenvalues_v1.pdf.ots` certifies `marked_length_spectrum_laplace_eigenvalues_v1.pdf` (SHA-256 `99c658897eb53bc386b19c08724686c16a463d65334bf9ee4d3255d6ccad0fd1`) — **Pending Bitcoin confirmation — submitted 2027-01-02 01:48 UTC** (calendars: `https://alice.btc.calendar.opentimestamps.org`, `https://bob.btc.calendar.opentimestamps.org`, `https://btc.calendar.catallaxy.com`, `https://finney.calendar.eternitywall.com`).

## Public Links & Third-Party Web Archives
- **Zenodo:** https://doi.org/10.5281/zenodo.25886485
- **GitHub:** https://github.com/david44hello/paper_marked_length_spectrum_laplace_eigenvalues/tree/v1
- **Wayback Machine** (`https://doi.org/10.5281/zenodo.25886485`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Wayback Machine** (`https://github.com/david44hello/paper_marked_length_spectrum_laplace_eigenvalues/tree/v1`): `unavailable` (Best-effort ping did not complete within 6s (TimeoutError: The read operation timed out))
- **Software Heritage** (`https://github.com/david44hello/paper_marked_length_spectrum_laplace_eigenvalues`): `unavailable` (Best-effort ping did not complete within 6s (URLError: <urlopen error _ssl.c:984: The handshake operation timed out>))

## How Anyone Can Independently Verify This Proof

1. **Check that the artifact files match the signed manifest:**
   ```bash
   sha256sum -c SHA256SUMS.txt
   ```
2. **Verify the OpenTimestamps Bitcoin proof (no installation required):**
   - Drag and drop `SHA256SUMS.txt` and `SHA256SUMS.txt.ots` onto **https://opentimestamps.org**
   - Or drag and drop `marked_length_spectrum_laplace_eigenvalues_v1.pdf` and `marked_length_spectrum_laplace_eigenvalues_v1.pdf.ots` directly onto **https://opentimestamps.org**
   - Or from the command line (`opentimestamps-client`):
     ```bash
     ots verify SHA256SUMS.txt.ots
     ```
3. **Verify the instant RFC 3161 UTC timestamp with standard OpenSSL:**
   ```bash
   openssl ts -verify -in SHA256SUMS.txt.tsr -data SHA256SUMS.txt -CAfile /etc/ssl/certs/ca-certificates.crt
   openssl ts -reply -in SHA256SUMS.txt.tsr -text
   ```
