// Exam blueprint and learning objectives of CTFL v4.0.1, paraphrased.
export const EXAM = { total: 40, pass: 26, minutes: 60, extraMinutes: 75 };

// blueprint = number of exam questions per K-level
export const CHAPTERS = [
  { n: 1, title: 'Fundamentals of testing', minutes: 180, blueprint: { 1: 2, 2: 6 } },
  { n: 2, title: 'Testing throughout the SDLC', minutes: 130, blueprint: { 1: 2, 2: 4 } },
  { n: 3, title: 'Static testing', minutes: 80, blueprint: { 1: 2, 2: 2 } },
  { n: 4, title: 'Test analysis and design', minutes: 390, blueprint: { 2: 6, 3: 5 } },
  { n: 5, title: 'Managing the test activities', minutes: 335, blueprint: { 1: 1, 2: 5, 3: 3 } },
  { n: 6, title: 'Test tools', minutes: 20, blueprint: { 1: 1, 2: 1 } },
];
export const chapterTotal = c => Object.values(c.blueprint).reduce((a, b) => a + b, 0);

// lo: [K-level, topic]
export const LOS = {
  '1.1.1': [1, 'Typical test objectives'], '1.1.2': [2, 'Testing versus debugging'],
  '1.2.1': [2, 'Why testing is necessary'], '1.2.2': [1, 'Testing and quality assurance'],
  '1.2.3': [2, 'Root cause, error, defect, failure'], '1.3.1': [2, 'The seven testing principles'],
  '1.4.1': [2, 'Test activities and tasks'], '1.4.2': [2, 'Context and the test process'],
  '1.4.3': [2, 'Testware per activity'], '1.4.4': [2, 'Value of traceability'],
  '1.4.5': [2, 'Roles in testing'], '1.5.1': [2, 'Generic tester skills'],
  '1.5.2': [1, 'Whole team approach'], '1.5.3': [2, 'Independence of testing'],
  '2.1.1': [2, 'SDLC impact on testing'], '2.1.2': [1, 'Good practices for every SDLC'],
  '2.1.3': [1, 'Test-first approaches'], '2.1.4': [2, 'DevOps and testing'],
  '2.1.5': [2, 'Shift left'], '2.1.6': [2, 'Retrospectives'],
  '2.2.1': [2, 'Test levels'], '2.2.2': [2, 'Test types'],
  '2.2.3': [2, 'Confirmation versus regression testing'], '2.3.1': [2, 'Maintenance testing and triggers'],
  '3.1.1': [1, 'Work products for static testing'], '3.1.2': [2, 'Value of static testing'],
  '3.1.3': [2, 'Static versus dynamic testing'], '3.2.1': [1, 'Early stakeholder feedback'],
  '3.2.2': [2, 'Review process activities'], '3.2.3': [1, 'Review roles'],
  '3.2.4': [2, 'Review types'], '3.2.5': [1, 'Review success factors'],
  '4.1.1': [2, 'Categories of test techniques'], '4.2.1': [3, 'Equivalence partitioning'],
  '4.2.2': [3, 'Boundary value analysis'], '4.2.3': [3, 'Decision table testing'],
  '4.2.4': [3, 'State transition testing'], '4.3.1': [2, 'Statement testing'],
  '4.3.2': [2, 'Branch testing'], '4.3.3': [2, 'Value of white-box testing'],
  '4.4.1': [2, 'Error guessing'], '4.4.2': [2, 'Exploratory testing'],
  '4.4.3': [2, 'Checklist-based testing'], '4.5.1': [2, 'Collaborative user stories'],
  '4.5.2': [2, 'Acceptance criteria formats'], '4.5.3': [3, 'ATDD'],
  '5.1.1': [2, 'Test plan purpose and content'], '5.1.2': [1, 'Tester in release and iteration planning'],
  '5.1.3': [2, 'Entry and exit criteria'], '5.1.4': [3, 'Estimation techniques'],
  '5.1.5': [3, 'Test case prioritization'], '5.1.6': [1, 'Test pyramid'],
  '5.1.7': [2, 'Testing quadrants'], '5.2.1': [1, 'Risk level'],
  '5.2.2': [2, 'Project versus product risks'], '5.2.3': [2, 'Product risk analysis'],
  '5.2.4': [2, 'Product risk control'], '5.3.1': [1, 'Test metrics'],
  '5.3.2': [2, 'Test reports'], '5.3.3': [2, 'Communicating test status'],
  '5.4.1': [2, 'Configuration management'], '5.5.1': [3, 'Defect reports'],
  '6.1.1': [2, 'Tool support for testing'], '6.2.1': [1, 'Benefits and risks of automation'],
};
export const kOf = lo => LOS[lo][0];
export const chapterOf = lo => +lo[0];
