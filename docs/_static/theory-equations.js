// Keep MathJax's glyphs, spacing and accessible MathML. Let the browser wrap
// the rendered line at an outer equals sign before scaling an individual side.
function wrapTheoryEquations() {
  const containers = document.querySelectorAll('.rst-content .math mjx-container[jax="SVG"]');
  for (const [index, container] of containers.entries()) {
    const svg = container.querySelector(':scope > svg');
    const drawing = svg?.querySelector(':scope > g');
    let row = drawing?.querySelector(':scope > [data-mml-node="math"]');
    if (!row || !svg.getAttribute('width').endsWith('ex')) continue;
    while (row.children.length === 1 && row.firstElementChild.matches('[data-mml-node="mrow"], [data-mml-node="mstyle"], [data-mml-node="TeXAtom"]')) {
      row = row.firstElementChild;
    }

    const view = svg.viewBox.baseVal;
    const cuts = [view.x];
    let depth = 0;
    let previous = '';
    for (const term of row.children) {
      let token = term;
      while (token.children.length === 1 && token.matches('[data-mml-node="TeXAtom"], [data-mml-node="mrow"], [data-mml-node="mstyle"]')) {
        token = token.firstElementChild;
      }
      const code = token.matches('[data-mml-node="mo"], [data-mml-node="mi"]') && token.children.length === 1
        ? token.firstElementChild.getAttribute('data-c') : '';
      if (['28', '5B', '7B', '27E8', '230A', '2308'].includes(code)) depth++;
      if (['29', '5D', '7D', '27E9', '230B', '2309'].includes(code)) depth = Math.max(0, depth - 1);
      if (code === '3D' && depth === 0 && term.previousElementSibling && term.nextElementSibling && previous !== '3A') {
        // Compose only SVG transforms so hidden equations work without forcing page layout.
        let point = new DOMPoint(0, 0);
        for (let group = term; group !== svg; group = group.parentElement) {
          const transforms = group.transform.baseVal;
          for (let i = transforms.numberOfItems - 1; i >= 0; i--) {
            point = point.matrixTransform(transforms.getItem(i).matrix);
          }
        }
        const position = point.x;
        if (position > cuts[cuts.length - 1] && position < view.x + view.width) cuts.push(position);
      }
      previous = code;
    }
    if (cuts.length === 1) continue;

    cuts.push(view.x + view.width);
    const width = view.width;
    const widthEx = parseFloat(svg.getAttribute('width'));
    const run = document.createElement('span');
    run.className = 'equation-run';
    drawing.id ||= 'theory-equation-' + index;
    svg.replaceWith(run);
    for (let i = 0; i < cuts.length - 1; i++) {
      const part = i === 0 ? svg : svg.cloneNode(false);
      if (i > 0) {
        const use = document.createElementNS(svg.namespaceURI, 'use');
        use.setAttribute('href', '#' + drawing.id);
        part.append(use);
        run.append(document.createElement('wbr'));
      }
      const length = cuts[i + 1] - cuts[i];
      part.setAttribute('viewBox', [cuts[i], view.y, length, view.height].join(' '));
      part.setAttribute('width', (widthEx * length / width) + 'ex');
      run.append(part);
    }
  }
  // A plain three-cell equation row can flow its label onto the next line.
  for (const table of document.querySelectorAll('.theory-table table:has(.equation-run)')) {
    if ([...table.rows].every(({cells}) => cells.length === 3 && cells[0].matches(':empty') &&
        cells[2].matches('.equation-number') && [...cells].every(c => c.rowSpan === 1 && c.colSpan === 1))) {
      table.classList.add('equation-rows');
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.MathJax?.startup?.promise?.then(wrapTheoryEquations);
});
