// One worked example per section of the notes, keyed like LESSONS: "chapter.section index". [title, steps]
export const EXAMPLES = {
  '1.0': ['A parcel tracker shows the wrong day', [
    'A tester enters a parcel sent on 31 March and sees “Delivery: 32 March”. A failure was triggered: this is testing.',
    'A developer repeats the steps, finds that the month end is ignored, and corrects the code: this is debugging.',
    'The tester repeats the 31 March case: confirmation testing. Then other dates and the sorting of parcels: regression testing.']],
  '1.1': ['A library fine is calculated wrongly', [
    'Root cause: the rule was only passed on by phone, because nobody had time to write it down.',
    'Error: the developer hears “after 14 days” but writes “from day 14”.',
    'Defect: the code compares with ≥ 14 instead of > 14.',
    'Failure: a reader who returns a book on day 14 has to pay.',
    'Quality assurance would change the process, for example by requiring written rules. Testing finds the wrong amount.']],
  '1.2': ['Spot the principle', [
    '“Our 400 tests have been green for a year, yet users still report problems”: tests wear out.',
    '“Two of our thirty modules cause most tickets”: defects cluster together.',
    '“Everything meets the requirements, but nobody uses the app”: absence-of-defects fallacy.',
    '“A game and a pacemaker need different tests”: testing is context dependent.']],
  '1.3': ['One story through the test process', [
    'Analysis: from the story “reset my password” comes the test condition “expired link”.',
    'Design: test case “open the link after 25 hours, expect a clear message”. It needs a link that is older than a day.',
    'Implementation: that old link is created, the test is put in a suite and the environment is prepared.',
    'Execution: the test is run and logged. Completion: the useful parts are kept for the next release.']],
  '1.4': ['The same problem, reported twice', [
    'Poor: “You broke the search again.” It blames a person and says nothing useful.',
    'Better: “Searching for ‘café’ returns no results in build 88. I expected the three cafés in the list.” It is factual and can be acted on.',
    'An independent tester found it because the team only ever typed words without accents.']],
  '2.0': ['One feature, three test-first approaches', [
    'TDD: a developer writes a failing test for “10 kg costs €12”, makes it pass, then tidies the code.',
    'ATDD: before coding, the team turns the acceptance criterion “heavier than 30 kg is refused” into test cases.',
    'BDD: “Given a parcel of 31 kg, when I ask for a price, then I am told it is too heavy.”']],
  '2.1': ['Moving a problem to the left', [
    'Last release: slow search was found in the week before launch.',
    'Retrospective: the team agrees to state a response time in every story and to measure it in the pipeline.',
    'Next release: a slow query is found the day it is written. System and acceptance testing still take place.']],
  '2.2': ['One payment app, five levels', [
    'Component: the function that rounds amounts, tested alone with a stub for the database.',
    'Component integration: the basket passes its total to the payment module.',
    'System: a complete order, from login to receipt, including its speed.',
    'System integration: the app talks to the real bank interface.',
    'Acceptance: shop staff check that they can do their daily work with it.']],
  '2.3': ['Replacing an old records system', [
    'Trigger: migration to a new platform, followed by retirement of the old one.',
    'Test the converted data: are dates, accents and empty fields still right?',
    'Test the archive: can a ten-year-old record still be restored and read?',
    'Impact analysis shows which linked systems need regression tests.']],
  '3.0': ['What only a review could find in time', [
    'Two pages of a specification give different limits: 5 and 10 login attempts. No code exists yet.',
    'A review finds the contradiction directly. There is no failure to reproduce.',
    'Correcting one sentence takes minutes. Dynamic testing would have shown it only after the feature was built.',
    'How fast the login responds cannot be reviewed. That needs a dynamic test.']],
  '3.1': ['A review from start to finish', [
    'Planning: purpose, scope and exit criteria are set. Initiation: everyone has the document and knows their role.',
    'Individual review: Mia notes seven anomalies on her own.',
    'Communication and analysis: five turn out to be defects, one is a question and one is no problem at all.',
    'Fixing and reporting: the author corrects the five, and the result is reported.']],
  '3.2': ['Choosing the review type', [
    '“Can you have a quick look at this?”: informal review.',
    'The author explains the design so that new colleagues learn it: walkthrough.',
    'Experts must decide between two encryption methods: technical review.',
    'Safety-critical code, with metrics and the complete process: inspection.']],
  '4.0': ['One function, three viewpoints', [
    'Function: a discount for customers aged 65 and over.',
    'Black-box: from the rule, test 64 and 65.',
    'White-box: from the code, test each branch of the “if”.',
    'Experience-based: try an empty birth date, because that failed in the last project.']],
  '4.1': ['Coverage of a ticket price rule', [
    'Rule: ages 0–11 free, 12–64 full price, 65 and over reduced. A negative age is rejected.',
    'Partitions: below 0, 0–11, 12–64, 65 and over. That makes 4.',
    'Tests with 5, 30 and 40 hit two partitions, because 30 and 40 share one: 2 ÷ 4 = 50%.',
    '2-value boundaries: −1, 0, 11, 12, 64, 65. That makes 6 coverage items.']],
  '4.2': ['Statement and branch coverage in five lines', [
    'Code: read a; if a > 0 then print a; if a > 9 then print “big”; end.',
    'Test a = 12: both conditions are true, so every statement runs: 100% statement coverage with one test.',
    'The two “false” branches were not taken, so branch coverage is below 100%.',
    'Add a = 0: both conditions are false. Now all branches are covered with two tests.']],
  '4.3': ['Three ways to test an upload button', [
    'Error guessing: upload an empty file, a huge file and a name with an emoji.',
    'Exploratory, 60 minutes, charter “explore uploads on a slow connection to find data loss”. A debriefing follows.',
    'Checklist: “Can the user cancel?”, “Does the message say what to do next?”']],
  '4.4': ['From story to test cases', [
    'Story: “As a member, I want to extend a loan so that I can finish the book.”',
    'Criterion: a loan can be extended twice, unless somebody has reserved the book.',
    'Positive tests: first and second extension succeed.',
    'Negative tests: third extension is refused; a reserved book is refused.',
    'A test for paying fines does not belong here: it goes beyond the story.']],
  '5.0': ['Ready to start, ready to stop', [
    'Entry criteria: the environment runs, test data is loaded and the smoke test passes.',
    'Exit criteria: all planned tests were run, 90% of the requirements are covered and no critical defect is open.',
    'Time runs out at 85%. Stakeholders look at the remaining risk and accept it: testing may end.']],
  '5.1': ['Estimate, then put in order', [
    'Three-point: 4, 7 and 16 days give (4 + 28 + 16) ÷ 6 = 8 days, with SD (16 − 4) ÷ 6 = 2.',
    'Additional coverage: T1 covers A, B, C; T2 covers A, B; T3 covers D.',
    'T1 goes first with three items. T2 now adds nothing, while T3 adds D.',
    'Order: T1, T3, T2.']],
  '5.2': ['Where does this test belong?', [
    'A component test in the pipeline: Q1, bottom of the pyramid.',
    'An example from a user story, checked automatically: Q2.',
    'A session in which users try the new screen: Q3.',
    'A load test with 5,000 visitors: Q4.']],
  '5.3': ['One risk from start to finish', [
    'Identification, in a workshop: “the exchange rate may be out of date”. It is a product risk.',
    'Assessment: likelihood 0.4 and impact €50,000 give a risk level of €20,000.',
    'Mitigation: an experienced tester, a review of the interface and tests around midnight.',
    'Monitoring: after two weeks without findings, the team lowers the likelihood.']],
  '5.4': ['A defect report that can be acted on', [
    'Title: Receipt shows € 0.00 after paying with a gift card.',
    'Environment: test server, build 214, Safari on iPad.',
    'Steps: put a book of €12 in the basket, pay with gift card TEST-50, open the receipt.',
    'Expected: €12.00. Actual: €0.00. Severity high, priority high.',
    'If the test environment turns out to be the cause, the report is a false positive and is closed with that reason.']],
  '6.0': ['Which tool does the job?', [
    'Find unreachable code before a merge: static analysis tool.',
    'Create 500 customers with valid postcodes: test design and implementation tool (test data).',
    'Simulate 5,000 users: non-functional testing tool.',
    'See which requirement has no test yet: test management tool.']],
  '6.1': ['Is automating this test worth it?', [
    'A check runs every night on ten browsers: good candidate, because it is repeated often and has a clear result.',
    'Is the new icon friendly? Poor candidate, because it needs human judgment.',
    'The screen changes every week: count the maintenance before deciding.']],
};
