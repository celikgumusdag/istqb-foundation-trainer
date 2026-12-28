// Diagrams for the notes, keyed by "chapter.section".
const steps = (xs, cls = '') => `<ol class="steps ${cls}">${xs.map(([a, b]) => `<li><b>${a}</b>${b ? `<span>${b}</span>` : ''}</li>`).join('')}</ol>`;
const cap = (t, body) => `<figure class="fig"><figcaption>${t}</figcaption>${body}</figure>`;

// SVGs are drawn 360 wide, so their text stays readable on a phone.
const head = id => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10Z" class="af"/></marker></defs>`;
const box = (x, y, w, t) => `<rect x="${x}" y="${y}" width="${w}" height="44" rx="14" class="st"/><text x="${x + w / 2}" y="${y + 28}" class="n">${t}</text>`;
const line = () => {
  const dot = (x, v, c) => `<g transform="translate(${x} 62)"><circle r="16" class="${c}"/><text y="5" class="n">${v}</text></g>`;
  return `<svg viewBox="0 0 360 140" role="img" aria-label="Valid values 1 to 30. Two-value tests: 0, 1, 30, 31. Three-value adds minus 1, 2, 29 and 32."><path d="M0 62H360" class="ax"/><path d="M94 62H266" class="ok"/>
  ${[[18, '−1', 'h'], [56, 0, 'f'], [94, 1, 'f'], [132, 2, 'h'], [228, 29, 'h'], [266, 30, 'f'], [304, 31, 'f'], [342, 32, 'h']].map(a => dot(...a)).join('')}
  <text x="34" y="26">Rejected</text><text x="180" y="26">Accepted, 1 to 30</text><text x="326" y="26">Rejected</text>
  <circle cx="14" cy="116" r="8" class="f"/><text x="29" y="121" class="s">2-value set</text><circle cx="164" cy="116" r="8" class="h"/><text x="179" y="121" class="s">added by 3-value</text></svg>`;
};
const states = () => `<svg viewBox="0 0 360 176" role="img" aria-label="State diagram: new to paid by pay, paid to shipped by ship, new and paid to cancelled by cancel">${head('ah')}
  <g class="ln" marker-end="url(#ah)"><path d="M86 42H134"/><path d="M220 42H268"/><path d="M44 66C44 120 70 148 122 148"/><path d="M178 66V122"/></g>${box(2, 20, 84, 'New')}${box(136, 20, 84, 'Paid')}${box(270, 20, 88, 'Shipped')}${box(126, 126, 104, 'Cancelled')}
  <text x="108" y="28">pay</text><text x="242" y="28">ship</text><text x="90" y="112">cancel</text><text x="206" y="100">cancel</text></svg>`;
const flow = () => `<svg viewBox="0 0 360 196" role="img" aria-label="Control flow graph with a decision that has a true and a false branch">${head('ah2')}<g class="ln" marker-end="url(#ah2)"><path d="M72 88H94"/><path d="M168 62L200 40"/><path d="M280 44L318 64"/><path d="M168 114C210 160 290 160 322 112" class="hot"/></g>
  ${box(2, 66, 70, 'read a')}<path d="M140 44L184 88 140 132 96 88Z" class="st"/><text x="140" y="93" class="n">a &gt; 0?</text>${box(202, 14, 78, 'print a')}${box(288, 66, 70, 'return')}<text x="168" y="40">true</text><text x="244" y="176">false, missed when a = 5</text></svg>`;
const curve = () => `<svg viewBox="0 0 360 168" role="img" aria-label="Three-point estimate: optimistic 6, most likely 9, pessimistic 18 gives 10 plus or minus 2"><path d="M34 132C66 128 76 24 112 24S190 124 330 132Z" class="area"/><path d="M10 132H350" class="ax"/><path d="M137 36V132" class="hotl"/>
  <text x="34" y="158">a = 6</text><text x="108" y="158">m = 9</text><text x="326" y="158">b = 18</text><text x="180" y="42" class="n s">E = 10, SD = 2</text><text x="180" y="64" class="s">(6 + 4 × 9 + 18) ÷ 6</text></svg>`;

export const FIGURES = {
  '1.1': cap('How a slip becomes a problem', steps([['Root cause', 'Time pressure'], ['Error', 'A person writes “above 18”'], ['Defect', 'The code rejects 18'], ['Failure', 'An 18-year-old is refused']], 'chain')),
  '1.2': cap('The seven principles', `<ol class="seven">${['Testing shows the presence, not the absence, of defects', 'Exhaustive testing is impossible', 'Early testing saves time and money', 'Defects cluster together', 'Tests wear out', 'Testing is context dependent', 'Absence-of-defects fallacy'].map(t => `<li>${t}</li>`).join('')}</ol>`),
  '1.3': cap('The order of the work, with monitoring and control running alongside', steps([['Planning', 'Objectives'], ['Analysis', 'What to test'], ['Design', 'How to test'], ['Implementation', 'Get it ready'], ['Execution', 'Run and log'], ['Completion', 'Learn']], 'chain')),
  '1.4': cap('Independence grows with distance from the author', steps([['Author', 'None'], ['Team peer', 'Some'], ['Other team', 'High'], ['Outside company', 'Very high']], 'rise')),
  '2.0': cap('What each approach starts from', steps([['TDD', 'A failing component test'], ['ATDD', 'Acceptance criteria'], ['BDD', 'Behavior in plain language']], 'trio')),
  '2.2': cap('Five test levels, from one part to the whole', steps([['Component', 'One part, alone'], ['Component integration', 'Parts together'], ['System', 'The whole system'], ['System integration', 'With other systems'], ['Acceptance', 'Ready for its users?']], 'rise')),
  '3.1': cap('The five review activities', steps([['Planning', 'Scope, criteria'], ['Initiation', 'Everyone ready'], ['Individual review', 'Find anomalies'], ['Communication and analysis', 'Discuss, decide'], ['Fixing and reporting', 'Close it']], 'chain')),
  '3.2': cap('Review types by formality', steps([['Informal', 'No set process'], ['Walkthrough', 'Led by the author'], ['Technical review', 'Consensus of experts'], ['Inspection', 'Full process, metrics']], 'rise')),
  '4.1': cap('Boundary values for a weight of 1 to 30 kg', line()) + cap('Four valid transitions: three tests cover them all', states()),
  '4.2': cap('One test with a = 5 runs every statement, but not every branch', flow()),
  '5.1': cap('Three-point estimation', curve()),
  '5.2': cap('Test pyramid', '<div class="pyr"><div>End-to-end<small>few, slow</small></div><div>Integration<small>some</small></div><div>Component<small>many, fast, isolated</small></div></div>') + cap('Testing quadrants', '<div class="quad"><p></p><p>Supports the team</p><p>Critiques the product</p><p>Business</p><div><b>Q2</b>Functional tests, user story tests</div><div><b>Q3</b>Exploratory, usability, user acceptance</div><p>Technology</p><div><b>Q1</b>Component and component integration tests</div><div><b>Q4</b>Smoke and non-functional tests</div></div>'),
  '5.3': cap('Risk matrix: likelihood and impact give the level', `<div class="risk"><p></p>${['Low impact', 'Medium', 'High'].map(x => `<p>${x}</p>`).join('')}${[['Likely', 'Medium', 'High', 'High'], ['Possible', 'Low', 'Medium', 'High'], ['Unlikely', 'Low', 'Low', 'Medium']].map(r => `<p>${r[0]}</p>${r.slice(1).map(x => `<div class="${x[0]}">${x}</div>`).join('')}`).join('')}</div>`),
  '5.4': cap('Severity and priority are different questions', steps([['Severity', 'How bad is the impact?'], ['Priority', 'How soon must it be fixed?']], 'trio')),
};
