### Own buggy implementation – MyBug.js

**Introduced bug:** The method `isPasswordSame()` always returns `false`, even when comparing two identical passwords.

**Initial test result:** All 30 existing tests passed. The bug was not detected by the original test suite.

**Additional test:** A test was added to verify that two identical passwords return `true`.

**Result with MyBug.js:** 30 of 31 tests passed. The additional test failed and detected the bug.

**Result with Correct.js:** All 31 tests passed.

**Code coverage:** 100% statement, branch, function and line coverage for both versions.

**Conclusion:** 100% code coverage does not guarantee that all bugs are detected. The additional test revealed missing behavioural coverage in the original test suite.