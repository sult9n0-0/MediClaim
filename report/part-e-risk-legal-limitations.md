# Part E - Risk, Law, and Reflection

## 1. Risk Register (1-5 Likelihood x Impact)

- R-01 Remote access compromise: Inherent 4x5=20, Residual 2x5=10 (Top #1)
- R-02 Ransomware / claims encryption: Inherent 4x5=20, Residual 2x4=8 (Top #2)
- R-03 Health/claims data exfiltration: Inherent 3x5=15, Residual 2x4=8 (Top #3)
- R-04 Lateral movement across zones: Inherent 3x4=12, Residual 2x3=6 (Top #4)
- R-05 Delayed endpoint detection: Inherent 4x3=12, Residual 2x3=6 (Top #5)
- R-06 Backup deletion/tampering: Inherent 3x4=12, Residual 1x4=4
- R-07 Admin lockout during hardening: Inherent 3x3=9, Residual 1x2=2
- R-08 Secret or raw-log exposure: Inherent 2x4=8, Residual 1x2=2

## 2. Legal and Ethical Note

- HIPAA (45 CFR Part 164 Subpart D): Breach notification of unsecured PHI without unreasonable delay and within 60 calendar days of discovery (individual, media/HHS for 500+, annual HHS for <500; business associates within 60 days). Official sources accessed 2026-12-15.
- EU GDPR (Articles 33 and 34): Supervisory authority notification within 72 hours of awareness where risk exists, and high-risk data-subject notification without undue delay. Official source accessed 2026-12-15.
- Health-data protection principles: Data minimization, encryption and integrity controls, purpose limitation, and auditability using synthetic lab data only.

## 3. Prototype Limitations

Single-VM Ubuntu 24.04 lab (mediserver, 4096 MB RAM on ~7.79 GB host) with local restic repo; lacks enterprise scale, 24x7 monitoring, and vendor support.

## Official Source Links (Accessed 2026-12-15)
- HIPAA Breach Notification Rule: https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html
- EU GDPR (Reg. 2016/679): https://eur-lex.europa.eu/eli/reg/2016/679/oj
- NIST SP 800-61 Rev. 2: https://csrc.nist.gov/pubs/sp/800/61/r2/final
