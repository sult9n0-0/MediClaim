# Change Healthcare Cyberattack — Incident Narrative

**Project:** Detect, Harden, Recover
**Research date:** 2026-12-13

## Incident overview

In February 2024, Change Healthcare, a major healthcare claims-processing organization within UnitedHealth Group, suffered a ransomware and data-theft incident that disrupted healthcare administration across the United States.

UnitedHealth Group CEO Andrew Witty told the U.S. House Energy and Commerce Committee that compromised credentials were used to access a Change Healthcare Citrix remote-access portal on February 12, 2024. The portal did not have multi-factor authentication (MFA) enabled. Witty stated that the attacker moved laterally through the organization's systems and exfiltrated data. ALPHV/BlackCat ransomware was deployed on February 21, 2024. [1]

UnitedHealth Group disconnected affected environments to contain the incident. Its response included external security specialists, infrastructure rebuilding, device replacement, credential rotation, and service restoration. The incident disrupted claims processing and healthcare payments. Witty also described files containing protected health information (PHI) and personally identifiable information (PII). [1][3]

The U.S. Department of Health and Human Services Office for Civil Rights (HHS OCR) investigated the incident's HIPAA implications. HHS records that Change Healthcare notified OCR on July 31, 2025, that approximately 192.7 million individuals were impacted. This is the reported number of impacted individuals, not a claim that every individual's complete medical record was exposed. [2]

## Confirmed facts

The cited sources support the following points:

1. Compromised credentials were used to access the Citrix remote-access portal on February 12, 2024. [1]
2. The portal did not have MFA enabled, according to Witty. [1]
3. The attacker moved laterally and exfiltrated data. [1]
4. ALPHV/BlackCat ransomware was deployed on February 21, 2024. [1]
5. UnitedHealth Group disconnected affected environments as part of containment. [1]
6. HHS records a reported impact of approximately 192.7 million individuals. [2]

## Defensive analysis and inferences

The following are defensive conclusions, not independently established details of the original intrusion:

- Enforcing MFA on remote access could reduce the risk posed by stolen passwords.
- Least-privilege access and stronger identity controls could constrain compromised accounts.
- Network segmentation could restrict lateral movement.
- Centralized authentication and endpoint monitoring could improve detection.
- Isolated backups and tested restoration could improve recovery.
- Practised incident-response procedures could improve containment and coordination.

The public sources do not establish the complete initial credential-compromise mechanism, every step of the internal attack path, or every security control present or absent. This report does not assume those details.

## Relevance to the MediClaim simulation

MediClaim is a fictional healthcare claims-processing environment. The lab will test defensive lessons rather than reproduce the real intrusion:

1. Strong authentication for remote access.
2. Endpoint telemetry and centralized detection.
3. Monitoring of suspicious account and privilege activity.
4. Segmentation between remote-access, application, and database/backup zones.
5. Restricted backup access and verified restoration.
6. Incident response and evidence preservation.

All experiments will use synthetic data and isolated, authorized virtual machines.

## Sources

1. Witty, A. (2024, May 1). Testimony before the House Energy and Commerce Committee, Subcommittee on Oversight and Investigations. UnitedHealth Group. https://docs.house.gov/meetings/IF/IF02/20240501/117242/HHRG-118-IF02-Wstate-WittyS-20240501-U5.pdf

2. U.S. Department of Health and Human Services, Office for Civil Rights. Change Healthcare Cybersecurity Incident Frequently Asked Questions. https://www.hhs.gov/hipaa/for-professionals/special-topics/change-healthcare-cybersecurity-incident-frequently-asked-questions/index.html

3. U.S. Senate Committee on Finance. (2024, May 1). Hacking America's Health Care: Assessing the Change Healthcare Cyberattack and What's Next. U.S. Government Publishing Office. https://www.govinfo.gov/content/pkg/CHRG-118shrg63595/html/CHRG-118shrg63595.htm

**Access date:** December 13, 2026.