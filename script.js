// Serbia public-view Gap Explorer, ATC level 5, minimum 5 registers (16 Dec 2026).
const gapCharts = {
  therapy: {
    title: 'Where are the largest gaps?',
    subtitle: 'Missing substances by therapy area · top 6',
    scale: 250,
    rows: [
      ['Oncology & immunology', 218],
      ['Alimentary & metabolism', 200],
      ['Anti-infectives', 170],
      ['Nervous system', 163],
      ['Cardiovascular', 132],
      ['Various', 112],
    ],
  },
  peers: {
    title: 'How widely are they registered?',
    subtitle: 'Missing substances by number of registers listing them',
    scale: 500,
    rows: [
      ['5–9 registers', 473],
      ['10–14 registers', 280],
      ['15–19 registers', 334],
      ['20–24 registers', 247],
      ['25–29 registers', 135],
      ['30–39 registers', 60],
    ],
  },
};

const chartRows = document.querySelector('#chart-rows');
const chartFilters = [...document.querySelectorAll('.chart-filter')];

function renderChart(filter) {
  const chart = gapCharts[filter];
  chartRows.replaceChildren();
  document.querySelector('#chart-title').textContent = chart.title;
  document.querySelector('#chart-subtitle').textContent = chart.subtitle;
  chart.rows.forEach(([name, count]) => {
    const row = document.createElement('div');
    row.className = 'chart-row';

    const label = document.createElement('span');
    label.className = 'chart-label';
    label.textContent = name;

    const track = document.createElement('div');
    track.className = 'chart-track';
    track.setAttribute('aria-hidden', 'true');

    const bar = document.createElement('div');
    bar.className = 'chart-bar';
    bar.style.width = `${count / chart.scale * 100}%`;
    const value = document.createElement('strong');
    value.className = 'chart-value';
    value.textContent = count;
    track.append(bar);
    row.append(label, track, value);
    chartRows.append(row);
  });
  const scale = document.querySelector('#chart-scale');
  scale.replaceChildren();
  for (let tick = 0; tick <= 5; tick++) {
    const label = document.createElement('span');
    label.textContent = chart.scale * tick / 5;
    scale.append(label);
  }
}

chartFilters.forEach((button) => {
  button.addEventListener('click', () => {
    chartFilters.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    renderChart(button.dataset.chart);
  });
});
renderChart('therapy');

const solutions = {
  manufacturers: {
    label: 'Generic manufacturers',
    question: 'Which medicines are missing from my market?',
    description: 'Compare active substances against peer markets to identify potential portfolio gaps and see how widespread a medicine is across official registers.',
    linkText: 'Open Gap Explorer',
    path: 'gap-explorer.html',
    visualTitle: 'Gap explorer', visualPill: 'Market comparison',
    headings: ['Substance', 'Peer registers', 'Market'],
    rows: [
      ['Substance A', 90, 'Gap', false],
      ['Substance B', 72, 'Gap', false],
      ['Substance C', 63, 'Listed', true],
      ['Substance D', 51, 'Gap', false],
    ],
  },
  distributors: {
    label: 'Distributors & importers',
    question: 'What could I bring into this market?',
    description: 'Explore medicines that are widely registered elsewhere, supply with few holders, and distribution gaps. Find the companies and local partners behind potential opportunities.',
    linkText: 'Open Opportunity Finder',
    path: 'opportunity-finder.html',
    visualTitle: 'Opportunity finder', visualPill: 'Supply landscape',
    headings: ['Product', 'Market presence', 'Signal'],
    rows: [
      ['Product A', 83, 'Gap', false],
      ['Product B', 67, 'Thin supply', false],
      ['Product C', 51, 'Listed', true],
      ['Product D', 35, 'Shortage', false],
    ],
  },
  business: {
    label: 'Business development',
    question: 'Where are competitors and potential partners active?',
    description: 'Explore the geographic reach and portfolios of marketing authorisation holders, understand their therapeutic focus and identify groups relevant to your growth strategy.',
    linkText: 'Open Company Landscape',
    path: 'mah-landscape.html',
    visualTitle: 'Company landscape', visualPill: 'Company groups',
    headings: ['Company', 'Market reach', 'Profile'],
    rows: [
      ['Company A', 92, 'View', true],
      ['Company B', 76, 'View', true],
      ['Company C', 56, 'View', true],
      ['Company D', 28, 'View', true],
    ],
  },
  pricing: {
    label: 'Pricing & market access',
    question: 'How does the cost of treatment compare across countries?',
    description: 'Examine available pack prices, compare margins between price types and put countries side by side using the cost per defined daily dose where the data allows.',
    linkText: 'Open Price Benchmark',
    path: 'price-benchmark.html',
    visualTitle: 'Price benchmark', visualPill: 'Price comparison',
    headings: ['Market', 'Price level', 'Coverage'],
    rows: [
      ['Market A', 90, 'Available', true],
      ['Market B', 71, 'Available', true],
      ['Market C', 53, 'Available', true],
      ['Market D', 25, 'Available', true],
    ],
  },
  regulatory: {
    label: 'Regulatory & consulting',
    question: 'How current and complete is each medicine register?',
    description: 'Discover official registers, inspect source details, compare field completeness and understand the refresh status and reuse terms of the underlying data.',
    linkText: 'Open Registry Atlas',
    path: 'registry-atlas.html',
    visualTitle: 'Registry atlas', visualPill: 'Source quality',
    headings: ['Register', 'Completeness', 'Status'],
    rows: [
      ['Register A', 95, 'Current', true],
      ['Register B', 78, 'Current', true],
      ['Register C', 55, 'Review', false],
      ['Register D', 41, 'Review', false],
    ],
  },
};

const tabs = [...document.querySelectorAll('[data-solution]')];
const solutionPanel = document.querySelector('#solution-panel');
const miniWindow = document.querySelector('.mini-window');

function makeElement(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content) element.textContent = content;
  return element;
}

function selectSolution(tab) {
  const solution = solutions[tab.dataset.solution];
  tabs.forEach((button) => {
    const selected = button === tab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  solutionPanel.setAttribute('aria-labelledby', tab.id);
  document.querySelector('#solution-kicker').textContent = solution.label;
  document.querySelector('#solution-question').textContent = solution.question;
  document.querySelector('#solution-description').textContent = solution.description;
  const solutionLink = document.querySelector('#solution-link');
  solutionLink.href = `https://pharmalytics-demo.pages.dev/${solution.path}`;
  const linkArrow = makeElement('span', '', '↗');
  linkArrow.setAttribute('aria-hidden', 'true');
  solutionLink.replaceChildren(solution.linkText, linkArrow);

  const head = makeElement('div', 'mini-head');
  head.append(makeElement('span', 'mini-title', solution.visualTitle), makeElement('span', 'mini-pill', solution.visualPill));
  const headings = makeElement('div', 'mini-row mini-label');
  solution.headings.forEach((heading) => headings.append(makeElement('span', '', heading)));
  miniWindow.replaceChildren(head, headings);
  solution.rows.forEach(([label, percent, status, present]) => {
    const row = makeElement('div', 'mini-row');
    const barCell = makeElement('span');
    const bar = makeElement('i', 'mini-bar');
    bar.style.setProperty('--fill', `${percent}%`);
    barCell.append(bar);
    row.append(makeElement('span', '', label), barCell, makeElement('span', present ? 'mini-status present' : 'mini-status', status));
    miniWindow.append(row);
  });
  miniWindow.append(makeElement('p', 'mini-caption', 'Illustrative view'));
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => selectSolution(tab));
  tab.addEventListener('keydown', (event) => {
    const index = tabs.indexOf(tab);
    let nextIndex;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight': nextIndex = (index + 1) % tabs.length; break;
      case 'ArrowUp':
      case 'ArrowLeft': nextIndex = (index - 1 + tabs.length) % tabs.length; break;
      case 'Home': nextIndex = 0; break;
      case 'End': nextIndex = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    selectSolution(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const siteMenu = document.querySelector('#site-menu');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  siteMenu.classList.toggle('open', open);
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});
siteMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.querySelector('#year').textContent = String(new Date().getFullYear());
