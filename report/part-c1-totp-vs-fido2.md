# Part C1 - TOTP Phishing Limitations and FIDO2 / Passkey Comparison

## 1. TOTP Phishing Limitations
- No origin binding: A 6-digit TOTP code proves possession of the shared secret at a time window, not that the user is talking to the legitimate origin rather than a real-time phishing or reverse-proxy site.
- Real-time relay / AiTM risk: An attacker relaying credentials and TOTP codes in real time can capture a valid session token immediately.
- Secret/device exposure risks: Any compromise of seed material, backup sync, or a logged-in endpoint weakens authentication assurance.

## 2. FIDO2 / Passkeys Comparison
- Origin-bound cryptography: FIDO2 / WebAuthn signs challenges bound to the exact relying-party origin, preventing cross-site replay on lookalike phishing domains.
- Asymmetric keys & user verification: Private keys stay on the authenticator (passkey or hardware key) with biometric/PIN user verification rather than transmitting reusable one-time codes.
- Operational trade-offs: TOTP is simple to configure for basic lab testing (such as PAM TOTP on Linux), whereas FIDO2/passkeys offer stronger phishing resistance and smoother UX at the cost of authenticator/platform compatibility and recovery planning.

## 3. MediClaim Takeaway
Strong phishing-resistant MFA (FIDO2/passkeys) helps stop initial credential/MFA capture, while MFA alone does not stop post-authentication lateral movement or privilege abuse without segmentation and endpoint monitoring.
