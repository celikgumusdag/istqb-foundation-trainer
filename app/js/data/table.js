// Small HTML table for question stems: first row and first column are headings.
export const table = rows => `<div class="scroll"><table>${rows.map((r, i) => `<tr>${r.map((c, j) =>
  i && j ? `<td>${c}</td>` : `<th scope="${i ? 'row' : 'col'}">${c}</th>`).join('')}</tr>`).join('')}</table></div>`;
