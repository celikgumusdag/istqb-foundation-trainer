// Original study notes. t = section title, los = objectives covered, p = points, trap = exam trap.
export const LESSONS = {
1: [
 { t: 'What testing is for', los: ['1.1.1', '1.1.2'], p: [
  '<b>Objectives</b> include evaluating work products, causing failures and finding defects, reaching required coverage, reducing the risk of inadequate quality, checking requirements and regulations, informing stakeholders, and building confidence.',
  '<b>Verification</b> asks whether the product meets its specified requirements. <b>Validation</b> asks whether it meets users’ needs in its real environment.',
  '<b>Testing</b> triggers failures (dynamic) or finds defects directly (static). <b>Debugging</b> reproduces a failure, diagnoses the cause and fixes it. Confirmation testing and regression testing follow. A defect found by static testing only has to be removed: there is no failure to reproduce.'],
  trap: 'Fixing the cause of a failure is debugging. An answer that says testing removes defects is wrong.' },
 { t: 'Why testing is necessary', los: ['1.2.1', '1.2.2', '1.2.3'], p: [
  'Testing is a cost-effective way to detect defects, measures quality directly, represents users indirectly, and may be required by contract, law or standards.',
  '<b>Quality assurance</b> is process-oriented and preventive. <b>Quality control</b> is product-oriented and corrective. Testing is a form of quality control, next to formal methods, simulation and prototyping. Test results serve both: control uses them to fix defects, assurance to improve the process.',
  'A person makes an <b>error</b>, which puts a <b>defect</b> in a work product, which may cause a <b>failure</b> when executed. The <b>root cause</b> is the fundamental reason the problem arose.'],
  trap: 'Not every defect causes a failure, and not every failure comes from a defect: radiation or a magnetic field can cause one too.' },
 { t: 'Seven testing principles', los: ['1.3.1'], p: [
  '<b>Exhaustive testing</b> is only possible in trivial cases. Use test techniques, prioritization and risk to choose what to test.',
  '<b>Tests wear out</b> when the same tests are repeated on unchanged code: they get less effective at finding new defects. Change the tests and the data, or write new ones.',
  '<b>Absence-of-defects fallacy</b>: a product can meet every specified requirement and still fail its users. Verification needs validation next to it.',
  '<b>Defects cluster</b>: a few components usually hold most of the defects, which is why risk-based testing looks there first.'],
  trap: 'Tests wear out for finding new defects, but repeating them is still useful in automated regression testing.' },
 { t: 'Activities, testware and roles', los: ['1.4.1', '1.4.2', '1.4.3', '1.4.4', '1.4.5'], p: [
  '<b>Analysis</b> decides what to test (test conditions). <b>Design</b> decides how to test (test cases, coverage items, charters). <b>Implementation</b> gets everything ready (procedures, scripts, data, suites, environment with its stubs, drivers and simulators). <b>Execution</b> runs tests and logs results. <b>Completion</b> archives testware and collects lessons learned.',
  '<b>Planning</b> sets objectives and approach. <b>Monitoring</b> compares progress with the plan, and <b>control</b> takes the action needed. Both run continuously. The activities look like a sequence, but are often done iteratively or in parallel.',
  'Context factors include stakeholders, team skills, business domain, technology, project constraints, organization, SDLC and tools.',
  '<b>Traceability</b> between test basis, testware, results and defects supports coverage evaluation, impact analysis, audits and understandable reports.',
  'The <b>test management role</b> covers planning, monitoring, control and completion. The <b>testing role</b> covers analysis, design, implementation and execution. One person can hold both.'],
  trap: 'Test data requirements come from design. The test data itself is created during implementation.' },
 { t: 'Skills and team', los: ['1.5.1', '1.5.2', '1.5.3'], p: [
  'Useful skills: testing knowledge, thoroughness and curiosity, communication, analytical and critical thinking, technical knowledge, and domain knowledge.',
  'Confirmation bias makes people reject information that disagrees with their beliefs, so bad news about defects needs constructive communication.',
  'In the <b>whole team approach</b>, anyone with the skills can do any task and everyone owns quality. It improves team dynamics and communication, and creates synergy.',
  '<b>Independence</b> grows from the author, to a peer in the team, to testers outside the team, to testers outside the organization. It exposes different failures and challenges assumptions, but can cause isolation, an adversarial relationship, or developers losing their sense of responsibility for quality.'],
  trap: 'More independence is not always better. Most projects do best with several levels of independence.' }],
2: [
 { t: 'Testing in any lifecycle', los: ['2.1.1', '2.1.2', '2.1.3'], p: [
  'The SDLC affects the scope and timing of testing, the level of documentation, the techniques and approach, the extent of automation, and the tester’s role.',
  'In <b>sequential</b> models dynamic testing comes late. In <b>iterative and incremental</b> models each iteration may involve static and dynamic testing at all levels, which needs fast feedback and extensive regression testing. Agile teams expect change, so they prefer lightweight documentation and more test automation.',
  '<b>Good practices everywhere</b>: every development activity has a corresponding test activity; each level has its own objectives; analysis and design for a level start during the matching development phase; testers review drafts as soon as they are available.',
  '<b>TDD</b>: write a test, then the code, then refactor. <b>ATDD</b>: tests come from acceptance criteria before the feature is built. <b>BDD</b>: desired behavior in simple natural language, usually Given/When/Then.'],
  trap: 'Test analysis and design start in the corresponding development phase. Test execution does not.' },
 { t: 'DevOps, shift left, retrospectives', los: ['2.1.4', '2.1.5', '2.1.6'], p: [
  '<b>DevOps</b> gives fast feedback, promotes shift left through CI, stabilizes environments, makes non-functional qualities more visible and lowers regression risk. The price is a delivery pipeline and automation that must be built and maintained.',
  '<b>Shift left</b> means testing earlier: reviewing specifications, writing tests before code, using CI, static analysis before dynamic testing, and non-functional testing from component level.',
  '<b>Retrospectives</b> look at what went well, what did not, and how to improve. Follow-up on the actions is what makes them work.'],
  trap: 'Shift left does not mean that testing later in the SDLC is neglected. DevOps does not remove manual testing.' },
 { t: 'Test levels and test types', los: ['2.2.1', '2.2.2', '2.2.3'], p: [
  '<b>Component</b>: parts in isolation, usually by developers. <b>Component integration</b>: interfaces and interactions between components. <b>System</b>: end-to-end behavior and non-functional qualities of the whole system. <b>System integration</b>: interfaces to other systems and external services. <b>Acceptance</b>: validation and readiness for deployment.',
  'Acceptance testing forms: user, operational, contractual and regulatory, alpha (at the developer’s site) and beta (at the users’ own site).',
  '<b>Functional</b> testing checks what the system does. <b>Non-functional</b> testing checks how well it behaves. <b>Black-box</b> is based on specifications, and <b>white-box</b> on structure. All four types apply at every level.',
  '<b>Confirmation testing</b> checks that the original defect is fixed. <b>Regression testing</b> checks that a change did no harm elsewhere.'],
  trap: 'Levels are distinguished by test object, objectives, test basis, defects and failures, and approach and responsibilities.' },
 { t: 'Maintenance testing', los: ['2.3.1'], p: [
  'Triggers: <b>modifications</b> (planned enhancements, corrections, hot fixes), <b>upgrades or migrations</b> of the environment, and <b>retirement</b> of a system.',
  'Scope depends on the risk of the change, the size of the existing system and the size of the change. Impact analysis helps to find what could be affected. A migration also needs tests of the converted data.'],
  trap: 'Retirement is a trigger as well: data archiving and restore procedures may need testing.' }],
3: [
 { t: 'Static testing basics', los: ['3.1.1', '3.1.2', '3.1.3'], p: [
  'Almost any readable work product can be reviewed: requirements, code, test plans, user stories, contracts, models. Static analysis needs a formal structure or syntax.',
  'Static testing finds defects early, finds some that dynamic testing cannot (such as unreachable code), and builds shared understanding. It often costs less overall, even though reviews cost effort. It can check qualities that need no execution, such as maintainability.',
  'Static testing finds <b>defects directly</b>. Dynamic testing causes <b>failures</b>, from which defects are found by analysis. Static testing can also be applied to work products that cannot be executed.',
  'Typical static finds: requirement inconsistencies, design flaws, undefined variables, deviations from standards, incorrect interface specifications, some security vulnerabilities, and gaps in test basis coverage.'],
  trap: 'Performance efficiency can only be measured by executing the code, so it belongs to dynamic testing.' },
 { t: 'Review process and roles', los: ['3.2.1', '3.2.2', '3.2.3'], p: [
  'Early and frequent stakeholder feedback prevents misunderstood requirements, makes changes visible sooner, and keeps the team on the most valuable features.',
  'Five activities: <b>planning</b>, <b>review initiation</b>, <b>individual review</b>, <b>communication and analysis</b>, <b>fixing and reporting</b>.',
  'Reviewers note <b>anomalies</b>. Not every anomaly is a defect: each one is discussed and gets a status, an owner and an action.',
  '<b>Manager</b>: decides what is reviewed and provides resources. <b>Author</b>: creates and fixes the work product. <b>Moderator</b>: runs effective meetings and a safe environment. <b>Scribe</b>: records anomalies and decisions. <b>Reviewer</b>: performs the review. <b>Review leader</b>: takes overall responsibility, choosing who is involved, when and where.'],
  trap: 'Manager versus review leader: the manager provides staff and time, the leader organizes the review itself.' },
 { t: 'Review types and success', los: ['3.2.4', '3.2.5'], p: [
  '<b>Informal</b>: no defined process, main aim is finding anomalies. <b>Walkthrough</b>: led by the author; individual review beforehand is optional. <b>Technical review</b>: technically qualified reviewers led by a moderator, reaching consensus on a technical problem. <b>Inspection</b>: the most formal, follows the complete process and collects metrics.',
  'Success factors: clear objectives and measurable exit criteria, the right review type, small chunks, enough preparation time, feedback to authors, management support, a learning culture, training and well-run meetings.'],
  trap: 'In an inspection the author cannot act as review leader or scribe. Evaluating participants must never be an objective.' }],
4: [
 { t: 'Technique categories', los: ['4.1.1'], p: [
  '<b>Black-box</b> (specification-based): derived from specified behavior without looking inside. Tests stay useful if the implementation changes but the behavior does not.',
  '<b>White-box</b> (structure-based): derived from internal structure, so tests can only be created after design or implementation.',
  '<b>Experience-based</b>: use the tester’s knowledge. They can find defects that the other two miss, and complement them.'],
  trap: 'The effectiveness of experience-based techniques depends heavily on the tester’s skills.' },
 { t: 'Black-box techniques', los: ['4.2.1', '4.2.2', '4.2.3', '4.2.4'], p: [
  '<b>Equivalence partitioning</b>: split data into partitions processed the same way, and take one value from each. Coverage = partitions exercised ÷ all identified partitions, including invalid ones. <i>Each Choice</i> coverage exercises every partition of every parameter at least once, with no combinations required.',
  '<b>Boundary value analysis</b>: only for ordered partitions. The boundaries are a partition’s minimum and maximum. <i>2-value</i>: the boundary and its closest neighbor in the adjacent partition. <i>3-value</i>: the boundary and both neighbors.',
  '<b>Decision tables</b>: conditions and actions in rows, rules in columns. “–” means the condition is irrelevant, “N/A” that it is infeasible. Coverage = feasible columns exercised ÷ all feasible columns.',
  '<b>State transitions</b>: written as <i>event [guard] / action</i>. <i>All states</i> is weakest, <i>valid transitions</i> (0-switch) is the most widely used, and <i>all transitions</i> also attempts the invalid ones in the state table.'],
  trap: 'Full valid transitions coverage guarantees all states coverage. Full all transitions coverage guarantees both. Test only one invalid transition per test case to avoid defect masking.' },
 { t: 'White-box techniques', los: ['4.3.1', '4.3.2', '4.3.3'], p: [
  '<b>Statement coverage</b> = executed statements ÷ executable statements. 100% means each statement ran at least once, so each defective one may have caused a failure, but not certainly.',
  '<b>Branch coverage</b> = exercised branches ÷ all branches. A branch is a transfer of control between two nodes, <i>conditional</i> or <i>unconditional</i>, and is drawn as an arrow in a control flow graph.',
  'White-box testing covers the entire implementation even when the specification is vague, and gives an objective coverage measure. It will not find requirements that were never implemented. It also works without execution, for example in a dry run of code.'],
  trap: 'Branch coverage subsumes statement coverage. 100% branch coverage implies 100% statement coverage, never the other way round.' },
 { t: 'Experience-based techniques', los: ['4.4.1', '4.4.2', '4.4.3'], p: [
  '<b>Error guessing</b> anticipates errors, defects and failures from how the application worked before, typical developer errors, and failures in similar applications. Fault attacks are its methodical form.',
  '<b>Exploratory testing</b>: tests are designed, executed and evaluated at the same time while learning. Session-based testing adds a time box, a charter and session sheets. It suits poor specifications or time pressure.',
  '<b>Checklist-based testing</b>: items often phrased as questions. Gives some consistency without detailed test cases, with more coverage potential but less repeatability.'],
  trap: 'Checklists should not hold items that can be checked automatically, are better as entry or exit criteria, or are too general.' },
 { t: 'Collaboration-based approaches', los: ['4.5.1', '4.5.2', '4.5.3'], p: [
  'User stories follow the <b>3 Cs</b>: Card, Conversation, Confirmation. Good stories are <b>INVEST</b>: Independent, Negotiable, Valuable, Estimable, Small, Testable.',
  'A common format is “As a [role], I want [goal], so that [value]”. <b>Acceptance criteria</b> define the scope of the story, create agreement among stakeholders, describe positive and negative scenarios, and are the basis for acceptance testing.',
  'Acceptance criteria can be <b>scenario-oriented</b> (Given/When/Then) or <b>rule-oriented</b> (a verification list or an input-output table).',
  '<b>ATDD</b>: a specification workshop first, then test cases before implementation. Start with positive cases, then negative ones, then non-functional aspects. Stakeholders must be able to understand them.'],
  trap: 'ATDD test cases must cover all the characteristics of the user story and must not go beyond the story.' }],
5: [
 { t: 'Planning and criteria', los: ['5.1.1', '5.1.2', '5.1.3'], p: [
  'A <b>test plan</b> documents how objectives will be met, helps to anticipate challenges, and is a means of communication. It covers context, assumptions and constraints, stakeholders, communication, risk register, approach, budget and schedule, and shows how testing follows the <b>test policy</b> and <b>test strategy</b> or why it deviates.',
  '<b>Release planning</b>: write testable stories, analyze risk, estimate, set the approach. <b>Iteration planning</b>: detailed risk analysis of stories, testability, task breakdown and estimates.',
  '<b>Entry criteria</b> are preconditions: resources, testware, initial quality. <b>Exit criteria</b> say when an activity is complete: thoroughness measures and yes/no completion criteria. In Agile these are the <b>Definition of Ready</b> and <b>Definition of Done</b>.'],
  trap: 'Running out of time or budget can be a valid exit criterion if stakeholders have reviewed and accepted the risk.' },
 { t: 'Estimating and prioritizing', los: ['5.1.4', '5.1.5'], p: [
  '<b>Ratios</b>: metrics-based, from earlier projects. <b>Extrapolation</b>: metrics-based, from the current project, for example averaging the last three iterations. <b>Wideband Delphi</b>: expert-based, repeated isolated estimates until consensus (planning poker is a variant).',
  '<b>Three-point</b>: E = (a + 4m + b) ÷ 6 and SD = (b − a) ÷ 6, where a is optimistic, m most likely and b pessimistic.',
  'Prioritize by <b>risk</b>, by <b>coverage</b> (highest coverage first, or highest <i>additional</i> coverage next), or by <b>requirements</b>. Dependencies win: a prerequisite runs first even if its own priority is low.'],
  trap: 'With additional coverage, recalculate after every pick: only count what is not covered yet.' },
 { t: 'Pyramid and quadrants', los: ['5.1.6', '5.1.7'], p: [
  '<b>Test pyramid</b>: the higher the layer, the lower the granularity, isolation and speed of tests. Many small fast tests at the bottom, few end-to-end tests at the top.',
  '<b>Q1</b> technology facing, supports the team: component tests. <b>Q2</b> business facing, supports the team: functional tests, story tests, prototypes. <b>Q3</b> business facing, critiques the product: exploratory, usability, user acceptance. <b>Q4</b> technology facing, critiques the product: smoke and non-functional tests except usability.'],
  trap: 'Usability testing is Q3, not Q4.' },
 { t: 'Risk management', los: ['5.2.1', '5.2.2', '5.2.3', '5.2.4'], p: [
  '<b>Risk level</b> is a measure of likelihood and impact. Quantitative: likelihood × impact. Qualitative: a risk matrix.',
  '<b>Project risks</b> threaten schedule, budget or scope: late deliveries, staff shortage, scope creep, supplier failure. <b>Product risks</b> concern quality characteristics: wrong calculations, slow responses, security holes.',
  '<b>Product risk analysis</b> = identification and assessment. Risks are identified with brainstorming, workshops, interviews or cause-effect diagrams. The analysis influences the scope, levels, techniques, effort and priority of testing, so that the residual risk is as low as possible.',
  '<b>Product risk control</b> = mitigation and monitoring. Responses: mitigation by testing, acceptance, transfer, contingency plan.'],
  trap: 'Analysis = identification + assessment. Control = mitigation + monitoring. Wrong options often mix these.' },
 { t: 'Monitoring, configuration, defects', los: ['5.3.1', '5.3.2', '5.3.3', '5.4.1', '5.5.1'], p: [
  '<b>Metrics</b> cover project progress, test progress, product quality, defects, risk, coverage and cost. Examples: test cases run and passed (test progress), mean time to failure (product quality), defect density (defects), residual risk level (risk).',
  'A <b>progress report</b> is regular and supports ongoing control. A <b>completion report</b> summarizes a finished stage: evaluation, deviations, impediments, unmitigated risks, lessons learned.',
  '<b>Status</b> can be shared by talking, on dashboards such as burn-down charts, by e-mail or chat, in online documentation or in formal reports. Distance and time zones call for more formal ways.',
  '<b>Configuration management</b> uniquely identifies, version-controls and tracks test items and testware, so everything can be referenced unambiguously and earlier results reproduced. An approved item becomes a <b>baseline</b> that changes only through formal change control.',
  'A <b>defect report</b> gives enough information to resolve the issue: identifier, title, date and author, test object and environment, context, steps to reproduce, expected and actual results, severity, priority, status and references. A reported anomaly may also turn out to be a <b>false positive</b> or a change request.'],
  trap: 'Severity is the impact on stakeholders or requirements. Priority is the urgency to fix.' }],
6: [
 { t: 'Tool support', los: ['6.1.1'], p: [
  '<b>Management</b> tools handle requirements, tests, defects and configuration. <b>Static testing</b> tools support reviews and static analysis. <b>Design and implementation</b> tools generate test cases, data and procedures. <b>Execution and coverage</b> tools run tests and measure coverage.',
  '<b>Non-functional</b> tools do what is hard or impossible by hand. <b>DevOps</b> tools support pipelines and CI/CD. <b>Collaboration</b> tools support communication. Virtual machines and containers support <b>scalability and standardized deployment</b>.'],
  trap: 'Any tool that helps with testing counts as a test tool, even a spreadsheet.' },
 { t: 'Benefits and risks of automation', los: ['6.2.1'], p: [
  '<b>Benefits</b>: less repetitive manual work, fewer simple human errors, more objective assessment, measures people cannot derive, easier access to information, shorter execution, faster feedback, more time for deeper tests.',
  '<b>Risks</b>: unrealistic expectations, underestimated effort to introduce and maintain, automating what is better done by hand, relying on the tool too much, vendor dependency, abandoned open source, incompatibility, or a tool that does not meet regulatory needs.'],
  trap: 'Buying a tool does not guarantee success. Critical thinking is still needed.' }],
};
