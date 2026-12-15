# Part B3 — Custom Detection Rule Specifications & Lab Evidence Notes

## Rule 1: Privilege Escalation / Sudo Execution
- **ATT&CK ID:** T1548.003 (Abuse Elevation Control Mechanism: Sudo and Sudo Caching)
- **Log Source:** Linux `auditd` (`50-mediclaim.rules`: `-w /usr/bin/sudo -p x -k sudo-execution`) and PAM/sudo audit records
- **Plain-English Logic:** Trigger when `/usr/bin/sudo` is executed (`-p x`) or PAM/sudo records command execution/credential refresh for a user
- **Expected False Positives:** Legitimate administrative maintenance or troubleshooting via `sudo`
- **Severity:** Medium
- **Verified Lab Evidence:** Observed `key=sudo-execution` in `~/mediclaim-evidence/detection-tests/priv-config-check-20261215-145848.log` (`exe=/usr/bin/sudo`, `auid=yehwach`) and earlier `sudo-test-recent.txt`

## Rule 2: Identity & Account File Modification
- **ATT&CK ID:** T1098 / T1136 (Account Manipulation / Create Account)
- **Log Source:** Linux `auditd` (`50-mediclaim.rules`: `-w /etc/passwd -p wa -k identity`, `-w /etc/shadow -p wa -k identity`, `-w /etc/group -p wa -k identity`, `-w /etc/gshadow -p wa -k identity`)
- **Plain-English Logic:** Alert when write or attribute metadata changes (`-p wa`) occur on local user or group account databases
- **Expected False Positives:** Package installations creating system users/groups (`apt`/`dpkg`) or planned account administration
- **Severity:** High
- **Lab Status / Limitation:** Rule active in `auditctl -l` on `mediserver`; write/attribute trigger test not yet executed in this session

## Rule 3: Sudoers / Privilege Config Tampering
- **ATT&CK ID:** T1548.003
- **Log Source:** Linux `auditd` (`50-mediclaim.rules`: `-w /etc/sudoers -p wa -k privilege-config`, `-w /etc/sudoers.d -p wa -k privilege-config`)
- **Plain-English Logic:** Alert when `/etc/sudoers` or files under `/etc/sudoers.d` are written to or have attributes modified (`-p wa`)
- **Expected False Positives:** Planned `visudo` / `sudoers.d` updates or automated configuration runs
- **Severity:** High
- **Verified Lab Evidence:** Rule active in `auditctl -l`; read-only `sudo ls -la /etc/sudoers /etc/sudoers.d` in `priv-config-check-20261215-145848.log` confirmed `-p wa` does not falsely trigger on read-only listing

## Rule 4: Bulk File Modification / Ransomware Staging
- **ATT&CK ID:** T1486 (Data Encrypted for Impact)
- **Log Source:** Linux `auditd` / file integrity & backup verification logs
- **Plain-English Logic:** Detect rapid file overwrites, renames, or deletions across monitored claims/data directories
- **Expected False Positives:** Legitimate batch processing, dataset generation, or backup/restore operations
- **Severity:** Critical
- **Lab Status / Limitation:** Backup/restore baseline verified with `restic`; dedicated bulk-modification / ransomware-staging rule trigger remains pending

## Rule 5: Repeated Authentication / MFA Failures
- **ATT&CK ID:** T1110 (Brute Force)
- **Log Source:** Linux authentication logs (`/var/log/auth.log`), `sshd`, and `pam_google_authenticator` (intended for Wazuh ingestion/rule correlation)elation)
- **Plain-English Logic:** Detect repeated failed SSH/PAM or TOTP verification attempts within a short time window
- **Expected False Positives:** Typos, expired TOTP codes, or clock skew between client and server
- **Severity:** Medium
- **Verified Lab Evidence:** Failed TOTP login (`000000` rejected) and successful TOTP login (`216010` accepted) tested on `mediserver` with logs captured in `~/mediclaim-evidence/mfa-backup/auth-totp-test.log`; centralized Wazuh alert rule/capture not deployed in single-VM lab


