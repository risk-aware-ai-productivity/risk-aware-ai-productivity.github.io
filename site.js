const descriptions = {
  'Low High': 'Substantial potential savings with limited estimated added harm. Review the workflow and check that the quality target still holds.',
  'Medium High': 'The study highlights this region as a promising starting point for expert–LLM collaboration, with meaningful potential savings and risks that still warrant oversight.',
  'High High': 'Substantial potential savings can coexist with substantial added harm. Evaluate safeguards and oversight before adopting the workflow.',
  'Low Medium': 'Moderate potential savings and limited estimated added harm. The case for adoption depends on the local workflow.',
  'Medium Medium': 'Moderate potential savings come with meaningful risk. Weigh the value of the savings against the oversight the task needs.',
  'High Medium': 'Moderate potential savings come with substantial risk. Identify the likely consequences of errors and whether safeguards can reduce them.',
  'Low Low': 'Both potential savings and estimated added harm are limited. Adoption may have little effect on the task.',
  'Medium Low': 'Potential savings are limited while the risks still call for oversight.',
  'High Low': 'Limited potential savings accompany substantial added harm. This is a weak candidate for adoption.',
};

const cells = [...document.querySelectorAll('.cell')];
for (const cell of cells) {
  cell.addEventListener('click', () => {
    const { risk, reward } = cell.dataset;
    for (const option of cells) option.setAttribute('aria-pressed', String(option === cell));
    document.querySelector('#matrix-title').textContent = `${reward} reward · ${risk} risk`;
    document.querySelector('#matrix-description').textContent = descriptions[`${risk} ${reward}`];
  });
}

document.querySelector('#copy-bib').addEventListener('click', async () => {
  const bib = document.querySelector('#bib');
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(bib.textContent.trim());
    status.textContent = 'Copied to clipboard.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(bib);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Citation selected. Use your keyboard to copy it.';
  }
});
