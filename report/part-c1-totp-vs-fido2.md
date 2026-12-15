# Part C1 - TOTP MFA Limitations and FIDO2 / Passkey Comparison

## 1. Why PAM TOTP MFA Was Selected for the MediClaim Prototype
For the Ubuntu Server prototype (`mediserver`), SSH + PAM TOTP (`libpam-google-authenticator`) provides an immediate, self-contained second authentication factor without requiring external identity provider infrastructure or hardware security keys. Adding a time-based one-time password prevents simple credential-replay attacks using a stolen password alone, directly addressing the single-factor remote-access gap seen in the Change Healthcare incident.

## 2. Phishing and Session-Hijacking Limitations of TOTP
Although TOTP significantly improves upon password-only authentication, it is **not phishing-resistant**:
- **Real-Time Adversary-in-the-Middle (AiTM) Phishing:** An attacker operating a reverse-proxy phishing portal can capture both the user password and the 6-digit TOTP code in real time and replay them within the 30-second validity window before the code expires.
- **Shared-Secret Exposure:** TOTP relies on a symmetric shared secret (seed) stored on both the server (`~/.google_authenticator`) and the user authenticator device. If either endpoint or backup is compromised, future codes can be generated offline.
- **No Origin Binding:** A 6-digit code entered manually by a user is not cryptographically bound to the legitimate server domain or SSH host key, meaning the user can be tricked into submitting it to an imposter endpoint.

## 3. Why FIDO2 / WebAuthn Passkeys Are Stronger in Production
In a production healthcare clearinghouse or claims portal, **FIDO2 / WebAuthn passkeys** (or hardware security keys) provide phishing-resistant MFA:
- **Cryptographic Origin Binding:** Authentication uses public-key cryptography bound to the exact relying-party origin/domain; a rogue proxy domain cannot replay the assertion.
- **No Reusable Shared Secret on Server:** The server stores only the public key, eliminating symmetric seed theft risk.
- **Hardware-Backed User Verification:** Private keys remain inside a TPM, Secure Enclave, or FIDO2 authenticator and require local biometric or PIN verification.

## 4. References
- National Institute of Standards and Technology (NIST), *SP 800-63B: Digital Identity Guidelines - Authentication and Lifecycle Management*, Sections 5.1.4 and 5.1.9. Available: https://pages.nist.gov/800-63-3/sp800-63b.html (accessed Dec. 15, 2026).
- Cybersecurity and Infrastructure Security Agency (CISA), *Implementing Phishing-Resistant MFA*, Fact Sheet. Available: https://www.cisa.gov/resources-tools/resources/implementing-phishing-resistant-mfa (accessed Dec. 15, 2026).

