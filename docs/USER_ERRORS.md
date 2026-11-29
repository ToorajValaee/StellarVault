# Error reference guide

Contact [StellarVault support](mailto:tooraj.valaee@live.com) with the code, UTC
time and the action you selected. Do not send credentials, record contents or
browser-storage exports. A reference identifies a failure category, not proof
that a transaction failed or succeeded.

| Reference | Meaning and next step |
| --- | --- |
| SV-SETUP-001 | Setup could not be verified. Do not submit initialization again. Refresh the ledger check and inspect the recorded transaction in Transaction recovery. An absent registry snapshot does not prove failure. |
| SV-SETUP-CONSENT | No setup submission was attempted. Allow the encrypted recovery journal in the expanded Transaction recovery panel, then review setup approval again. |
| SV-SETUP-PENDING | An earlier signed transaction is unresolved. No new setup transaction was attempted. Inspect the recorded transaction; do not retry it. |
| SV-SETUP-CHECK | Account/network/storage preflight failed before a setup attempt. Check connectivity and refresh. This does not clear an earlier unresolved transaction. |
| SV-OPERATION | An operation could not be completed or verified. Check recovery state before any new write; contact support if it persists. |
| SV-CRYPTO | Encrypted data authentication/unlock failed. Check the passphrase, account and network. Preserve encrypted data. |
| SV-ACCESS | Account access could not be verified. Reopen the intended vault and check permissions. |
| SV-CANCELLED | The operation was interrupted. A submitted transaction can still have succeeded; inspect recovery before another write. |
| SV-UNEXPECTED | The application could not continue. Reopen it and inspect recovery if any transaction was in progress; contact support if the problem repeats. |

Email links open a draft only. Nothing is sent automatically. Raw exception
messages and JavaScript stacks are not included because they can contain
credentials or private record data. Support may request additional public
transaction metadata separately when relevant.
