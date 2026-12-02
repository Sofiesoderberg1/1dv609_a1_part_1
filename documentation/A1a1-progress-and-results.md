# A1.a1 – JavaScript test work and result record

This document records the current test design and the results that have actually been observed in the conversation. Any row marked **run locally** must be confirmed by running the updated project on the student's machine. Do not present predicted outcomes as measured results.

## 1. Password testing

The suite is in `js/practice/practice_write_run_tests/tests/password.test.js`.
It contains eight behavioural tests:

1. Reject a password that is too short.
2. Reject a password without a number.
3. Accept a valid password with a number.
4. Return a numeric hash.
5. Trim before checking minimum length.
6. Return false for different passwords.
7. Return true for identical passwords.
8. Reject an argument that is not a Password instance.

### Provided Password versions – observed results

All rows below use the updated eight-test Password suite. The first two implementations were rerun with the eighth test in the conversation. Coverage values are from the corresponding Jest outputs.

| Implementation | Passed | Failed | Failed test(s) | Statements | Branches | Functions | Lines |
|---|---:|---:|---|---:|---:|---:|---:|
| Correct | 8 | 0 | – | 100% | 100% | 100% | 100% |
| BugDoesNotHash | 7 | 1 | Hash is a number | 100% | 100% | 100% | 100% |
| BugDoesNotTrim | 7 | 1 | Too short after trimming | 100% | 100% | 100% | 100% |
| BugMissingNumberCheck | 7 | 1 | No number | 93.33% | 100% | 100% | 92.85% |
| BugMissingPasswordCheck | 6 | 2 | Too short; too short after trimming | 93.33% | 100% | 100% | 92.85% |
| BugNeverContainsNumbers | 3 | 5 | Valid password; hash; different passwords; same passwords; invalid argument | 41.17% | 50% | 33.33% | 43.75% |
| BugToShortPassword | 8 | 0 | – | 100% | 100% | 100% | 100% |
| BugVeryShort | 6 | 2 | Too short; too short after trimming | 94.11% | 83.33% | 100% | 93.75% |
| BugWrongHashingAlgorithm | 8 | 0 | – | 100% | 100% | 100% | 100% |
| BugWrongMessage | 6 | 2 | Too short; too short after trimming | 100% | 100% | 100% | 100% |
| BugisPasswordAlwaysSame | 7 | 1 | Different passwords | 100% | 100% | 100% | 100% |
| MyBug | **Run locally** | **Run locally** | Own mutant uses a different hash seed; it should preserve comparisons and pass current tests | **Run locally** | **Run locally** | **Run locally** | **Run locally** |

Important: The original `MyBug` made `isPasswordSame()` always return false. That mutant is caught by the new identical-password test, so it does **not** satisfy the Password instruction that the student's own buggy version must pass all tests. The included `MyBug.js` instead changes the hash seed from 7 to 8. It produces an incorrect hash value but should still pass the current suite because the suite checks hash type and comparison behaviour, not the exact hash value. Confirm this by running it locally.

### Password test matrix (Pass = test passes, Fail = test detects the mutant)

| Test | Correct | DoesNotHash | DoesNotTrim | MissingNumber | MissingPassword | NeverContainsNumbers | ToShortPassword | VeryShort | WrongHashing | WrongMessage | AlwaysSame | MyBug |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Too short | Pass | Pass | Pass | Pass | Fail | Pass | Pass | Fail | Pass | Fail | Pass | Run locally |
| No number | Pass | Pass | Pass | Fail | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Run locally |
| Valid password | Pass | Pass | Pass | Pass | Pass | Fail | Pass | Pass | Pass | Pass | Pass | Run locally |
| Hash is number | Pass | Fail | Pass | Pass | Pass | Fail | Pass | Pass | Pass | Pass | Pass | Run locally |
| Too short after trim | Pass | Pass | Fail | Pass | Fail | Pass | Pass | Fail | Pass | Fail | Pass | Run locally |
| Different passwords | Pass | Pass | Pass | Pass | Pass | Fail | Pass | Pass | Pass | Pass | Fail | Run locally |
| Same passwords | Pass | Pass | Pass | Pass | Pass | Fail | Pass | Pass | Pass | Pass | Pass | Run locally |
| Invalid argument | Pass | Pass | Pass | Pass | Pass | Fail | Pass | Pass | Pass | Pass | Pass | Run locally |

The table above is based on the supplied Jest failure output for each version. Confirm `MyBug` separately.

## 2. Testing with mocks – SwedishSocialSecurityNumber

The suite is in `js/practice/practice_write_mocked_tests/tests/SwedishSocialSecurityNumber.test.js`.
It uses a plain mock object made with `jest.fn()`. No real `SSNHelper` object is instantiated in this suite.

The revised tests cover getters, trimming, each validation error, calls to the helper, and the Luhn call. The mock's return values are reset before every test.

Provided buggy versions to run:

- `BuggySwedishSocialSecurityNumberNoLenCheck.js`
- `BuggySwedishSocialSecurityNumberNoTrim.js`
- `BuggySwedishSocialSecutityNumberNoLuhn.js`
- `BuggySwedishSocialSecutityNumberWrongYear.js`

Observed before the latest test-file revision: `NoLenCheck` caused 3 failing tests and 28 passing tests in the full project run; its target file coverage was 100% statements, branches, functions and lines. `NoTrim` passed the older suite (31/31 project tests), which showed the missing whitespace test. The revised suite now includes whitespace and interaction checks. Rerun all four versions locally and record the exact results and target-file coverage here.

| Implementation | Suite passed | Suite failed | Statements | Branches | Functions | Lines | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
| Correct | Run locally | Run locally | Run locally | Run locally | Run locally | Run locally | |
| NoLenCheck | Previously 3 failing tests in old suite; rerun | | | | | | Length validation omitted |
| NoTrim | Previously passed old suite; rerun | | | | | | New whitespace test should expose it |
| NoLuhn | Run locally | Run locally | Run locally | Run locally | Run locally | Run locally | Luhn helper is not called |
| WrongYear | Run locally | Run locally | Run locally | Run locally | Run locally | Run locally | Year getter starts at wrong index |

## 3. Testing with mocks – SSNHelper

The suite is in `js/practice/practice_write_mocked_tests/tests/SSNHelper.test.js` and tests the real helper directly.

The revised suite covers:
- Exact length, too short and too long.
- Correct format and missing hyphen.
- Valid month, month 13 and month 00.
- Valid day, day 31, day 32 and day 00.
- Valid and invalid Luhn checksums.

Provided buggy versions to run:

- `BuggySSNHelperAllowDayUpTo30.js`
- `BuggySSNHelperAllowMonth0.js`
- `BuggySSNHelperIncorrectFormat.js`
- `BuggySSNHelperMessyLuhn.js`
- `BuggySSNHelperWrongLength.js`

| Implementation | Suite passed | Suite failed | Statements | Branches | Functions | Lines | Expected detecting test (verify locally) |
|---|---:|---:|---:|---:|---:|---:|---|
| Correct | Run locally | Run locally | Run locally | Run locally | Run locally | Run locally | All tests pass |
| AllowDayUpTo30 | Run locally | Run locally | Run locally | Run locally | Run locally | Run locally | Accept day 31 |
| AllowMonth0 | Run locally | Run locally | Run locally | Run locally | Run locally | Run locally | Reject month 00 |
| IncorrectFormat | Run locally | Run locally | Run locally | Run locally | Run locally | Run locally | Reject SSN without hyphen |
| MessyLuhn | Run locally | Run locally | Run locally | Run locally | Run locally | Run locally | Accept known valid Luhn checksum |
| WrongLength | Run locally | Run locally | Run locally | Run locally | Run locally | Run locally | Reject input longer than 11 characters |

### Own additional mutant

`js/practice/practice_write_mocked_tests/src/bugs/MyBugSSNHelper.js` is an additional mutant based on the correct helper. It incorrectly accepts day 32 (`day <= 32`). The additional test `rejects day 32` should fail against this mutant and pass against the correct `SSNHelper`.

To demonstrate it, temporarily change the import at the top of `SSNHelper.test.js` from `../src/correct/SSNHelper.js` to `../src/bugs/MyBugSSNHelper.js`, run `npm test`, record the failing day-32 test, then restore the correct import.

## 4. Running the tests and recording coverage

Run commands from the `js` folder:

```bash
npm test
```

For each buggy implementation, temporarily change only the import in the relevant test file, run `npm test`, and record the results. Restore the correct import when finished. Do not edit the provided buggy implementations.

The coverage table from Jest includes statements, branches, functions and lines. Record the row for the implementation under test, not the combined `All files` row.
