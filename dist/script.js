const projects = {
  catchup: {
    number: '01', category: 'AI & PRODUCTIVITY', name: 'CatchUp',
    lead: 'Less catching up. More moving forward.',
    description: 'A browser workspace that turns long conversations into source-linked briefings, decisions, tasks, and unanswered questions. Each finding keeps its context, so you can go back to what was actually said.',
    stack: 'JavaScript · WebLLM · WebGPU · IndexedDB',
    role: 'Personal project · Product development',
    features: ['Built the browser workspace and source-linked task, decision, and question views.', 'Integrated on-device AI and cloud-provider modes with source validation and a labelled rules fallback.', 'Implemented local report storage, progress tracking, and Markdown export.'],
    live: 'https://catchup-workspace.vercel.app/', repo: 'https://github.com/guptavernit2-afk/CatchUp',
    note: 'The portfolio illustration is a stylized preview. Visit the live app to explore the actual workspace.'
  },
  descent: {
    number: '02', category: 'INTERACTIVE LEARNING', name: 'DescentLab',
    lead: 'See every step. Understand every optimizer.',
    description: 'A browser-based educational platform for understanding gradient-based optimization. Evolved from my first-year simulator into an interactive laboratory with guided lessons, model fitting, and repeatable experiments.',
    stack: 'React · TypeScript · Canvas 2D · Vite · Vitest',
    role: 'Personal project · Numerical engine & learning experience',
    features: ['Developed a testable numerical engine for six optimizers, with shared seeded noise, update snapshots, and explicit convergence or divergence handling.', 'Built interactive loss surfaces, contour views, playback, and diagnostics that read from the same experiment results.', 'Added guided lessons, linear-regression model fitting, learning-rate studies, and local experiment saving with share links and exports.'],
    live: 'https://descent-lab.vercel.app/',
    repo: 'https://github.com/guptavernit2-afk/descent-lab',
    evidence: [{label: 'Architecture & engine', url: 'https://github.com/guptavernit2-afk/descent-lab/blob/main/docs/architecture.md'}, {label: 'From first-year project to platform', url: 'https://github.com/guptavernit2-afk/descent-lab/blob/main/docs/project-notes.md'}],
    note: 'The card shows the actual application. These are educational two-parameter experiments, not neural-network training benchmarks or a universal ranking of optimizers.'
  },
  mediwatch: {
    number: '03', category: 'BACKEND & DATA', name: 'MediWatch',
    lead: 'Every signal. A clearer picture.',
    description: 'An educational patient-monitoring workspace that brings vital trends, persistent history, and reviewable alerts into one readable interface. Built around a FastAPI backend and SQLite storage.',
    stack: 'Python · FastAPI · SQLite · JavaScript', role: 'Personal project · Backend & application development',
    features: ['Rebuilt an early in-memory dashboard around stored patient histories, readings, notes, and alert acknowledgements.', 'Added typed validation and explicit, on-demand summaries with a rules-based fallback.', 'Implemented checked SQLite backups and safe restore tools, supported by regression tests and CI.'],
    live: 'https://mediwatch-ai.onrender.com',
    repo: 'https://github.com/guptavernit2-afk/MediWatch',
    note: 'Educational demonstration with fictional records, not a medical device. The hosted demo uses ephemeral storage; persistence across redeployments is not guaranteed.'
  },
  rover: {
    number: '04', category: 'TEAM PROJECT', name: 'Rover Fetch',
    lead: 'Reliable control behind a rover simulation.',
    description: 'A team hackathon project, hosted in the hackoween repository, that connects a rover simulator with an agent and run controls. My work focused on the engine boundary: how actions run, fail, recover, and finish.',
    stack: 'Python · HTTP APIs · Webots integration', role: 'Team contributor · Engine API & run control',
    features: ['Implemented the local HTTP engine API with validated actions, response allowlists, and serialized execution.', 'Added the run lifecycle, collision retry accounting, reset behavior, and private delivery evaluation.', 'Contributed explicit decision limits and fixes to recovery, assessed starts, and opt-in POV capture ownership.'],
    repo: 'https://github.com/parasmani-dev/hackoween',
    evidence: [{label: 'Engine API · PR #7', url: 'https://github.com/parasmani-dev/hackoween/pull/7'}, {label: 'Decision limits · PR #13', url: 'https://github.com/parasmani-dev/hackoween/pull/13'}, {label: 'Recovery & capture · PR #18', url: 'https://github.com/parasmani-dev/hackoween/pull/18'}],
    note: 'Team-built simulation based on an upstream foundation. Simulator, agent, interface, and recording work were shared across teammates; the contributions above describe my engine and integration work. The card is an illustration, not a simulation capture.'
  },
  devkit: {
    number: '05', category: 'DEVELOPER TOOLS', name: 'Devkit Lab',
    lead: 'Find the setting that will break the next deploy.',
    description: 'Compare a project’s environment template with its base settings and deployment overrides. The inspector highlights the declaration that needs attention. The same engine runs in a terminal or on a pull request.',
    stack: 'JavaScript · Node.js · GitHub Actions',
    role: 'Personal project · CLI and browser inspector',
    features: [
      'Made browser findings selectable so a developer can jump from a reported issue to the relevant line.',
      'Added policy generation and source scanning to catch settings used by JavaScript or TypeScript but missing from the template.',
      'Packaged the CLI as a GitHub Action. On AgentVerse, it caught a worker setting missing from the example configuration.'
    ],
    live: 'https://devkit-lab-beta.vercel.app/',
    repo: 'https://github.com/guptavernit2-afk/devkit_lab',
    evidence: [{ label: 'Worker configuration check', url: 'https://github.com/guptavernit2-afk/AgentVerse-Studio-Public/pull/1' }],
    note: 'Browser checks run on your device. Reports show key names and source locations while omitting setting values.'
  },
  agentverse: {
    number: '06', category: 'AI & DEVELOPER TOOLS', name: 'AgentVerse Studio',
    lead: 'Approve a plan. Try the change. Read the diff.',
    description: 'Give the hosted builder a public repository and a small web change. After you approve its plan, it edits a disposable copy and checks the result in Chromium. A passing build gives you a preview and a downloadable Git patch.',
    stack: 'TypeScript · Node.js · Git · Chromium',
    role: 'Maintainer · Public release and examples',
    features: [
      'Published the hosted builder with a review step for the proposed file change and its browser checks.',
      'Included a playable geography flashcard alongside the exact patch that created it.',
      'Documented the local workbench for running and verifying form apps on a developer’s machine.'
    ],
    live: 'https://agentverse-studio-demo.vercel.app/',
    repo: 'https://github.com/guptavernit2-afk/AgentVerse-Studio-Public',
    evidence: [{ label: 'Try the flashcard', url: 'https://agentverse-studio-demo.vercel.app/flashcard.html' }],
    note: 'Each hosted build targets one file in a small standalone web project. You review and apply the downloaded patch.'
  },
  avertiq: {
    number: 'WIP', category: 'CURRENTLY BUILDING', name: 'Avertiq',
    lead: 'A more traceable picture of complex incidents.',
    description: 'An ongoing chemical-transport training workspace with geographic context and explicit evidence labels. Application development and numerical research are separate tracks; current dashboard assessments are illustrative.',
    stack: 'React · TypeScript · MapLibre · SQLite / Drizzle · Python research', role: 'Ongoing research & application development',
    features: ['Developing saved incident inputs, immutable revision snapshots, and assessment job history.', 'Adding version checks, retry handling, export provenance, and verified local backup/recovery workflows.', 'Building checked research handoffs, comparison reports, and explicit reinspection of archived records.'],
    repo: 'https://github.com/guptavernit2-afk/Avertiq_',
    evidence: [{label: 'Backend implementation notes', url: 'https://github.com/guptavernit2-afk/Avertiq_/blob/main/docs/BACKEND_MILESTONE.md'}],
    note: 'Training and research work in progress. Illustrative dashboard results are not validated physical hazard predictions or operational emergency guidance.'
  }
};

const dialog = document.querySelector('#project-dialog');
const dialogContent = document.querySelector('#dialog-content');
let previousFocus;
function openProject(key) {
  const p = projects[key];
  if (!p) return;
  previousFocus = document.activeElement;
  dialogContent.innerHTML = `<p class="eyebrow muted">${p.number} / ${p.category}</p><h2 id="dialog-title">${p.name}<span class="blue">.</span></h2><p class="dialog-lead">${p.lead}</p><p class="dialog-description">${p.description}</p><div class="dialog-facts"><div><span>BUILT WITH</span><p>${p.stack}</p></div><div><span>MY ROLE</span><p>${p.role}</p></div></div><h3 class="dialog-section-title">My contribution</h3><ul class="dialog-features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>${p.evidence ? `<div class="dialog-evidence"><span class="eyebrow muted">EXPLORE THE WORK</span>${p.evidence.map(e => `<a class="text-link" href="${e.url}" target="_blank" rel="noopener noreferrer">${e.label} ↗</a>`).join('')}</div>` : ''}<div class="dialog-actions">${p.live ? `<a class="button button-dark" href="${p.live}" target="_blank" rel="noopener noreferrer">Explore live project <span>↗</span></a>` : ''}<a class="${p.live ? 'text-link' : 'button button-dark'}" href="${p.repo}" target="_blank" rel="noopener noreferrer">View on GitHub <span>↗</span></a></div><p class="dialog-note">${p.note}</p>`;
  dialog.showModal();
}
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.project)));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => previousFocus?.focus({ preventScroll: true }));

const header = document.querySelector('.site-header');
const navigation = document.querySelector('#primary-navigation');
const menuToggle = document.querySelector('.nav-toggle');
if (header && navigation && menuToggle) {
  const mobileNavigation = matchMedia('(max-width: 860px)');
  const setMenuOpen = open => {
    header.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.querySelector('span').textContent = open ? 'Close' : 'Menu';
  };
  header.classList.add('nav-ready');
  menuToggle.hidden = false;
  menuToggle.addEventListener('click', () => setMenuOpen(!header.classList.contains('is-open')));
  header.querySelector('.wordmark').addEventListener('click', () => setMenuOpen(false));
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenuOpen(false);
  });
  navigation.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const wasOpen = header.classList.contains('is-open');
    setMenuOpen(false);
    if (wasOpen) {
      const destination = document.getElementById(link.hash.slice(1));
      if (destination) {
        destination.tabIndex = -1;
        requestAnimationFrame(() => destination.focus({ preventScroll: true }));
      }
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setMenuOpen(false);
      menuToggle.focus({ preventScroll: true });
    }
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) setMenuOpen(false);
  });
  mobileNavigation.addEventListener('change', () => setMenuOpen(false));
  const navSections = [...navigation.querySelectorAll('a[href^="#"]')]
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(item => item.section);
  let scrollFrame;
  function updateNavigation() {
    scrollFrame = undefined;
    const marker = header.getBoundingClientRect().bottom + 70;
    let current;
    navSections.forEach(item => {
      if (item.section.getBoundingClientRect().top <= marker) current = item.link;
    });
    navSections.forEach(({ link }) => {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  const scheduleNavigation = () => {
    if (scrollFrame === undefined) scrollFrame = requestAnimationFrame(updateNavigation);
  };
  addEventListener('scroll', scheduleNavigation, { passive: true });
  addEventListener('resize', scheduleNavigation);
  updateNavigation();
}

const mascot = document.querySelector('#mascot');
const hint = document.querySelector('#mascot-hint');
const messages = ['curiosity looks good on you.', 'a little joy, delivered.', 'okay, back to building :)', 'you made my pixels happy.'];
let clicks = 0;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
mascot.addEventListener('click', () => {
  hint.textContent = messages[clicks++ % messages.length];
  if (reduceMotion.matches) return;
  mascot.classList.remove('joy');
  void mascot.offsetWidth;
  mascot.classList.add('joy');
  const bounds = mascot.getBoundingClientRect();
  for (let i = 0; i < 15; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.setAttribute('aria-hidden', 'true');
    const angle = (Math.PI * 2 * i) / 15;
    const radius = 80 + Math.random() * 80;
    piece.style.cssText = `--x:${bounds.x + bounds.width / 2}px;--y:${bounds.y + bounds.height / 2}px;--dx:${Math.cos(angle) * radius}px;--dy:${Math.sin(angle) * radius}px;--rotation:${Math.random() * 400}deg;background:${['#3455e7', '#a9b276', '#c6b6df', '#f0bc77'][i % 4]};`;
    document.body.append(piece);
    setTimeout(() => piece.remove(), 1000);
  }
});
mascot.addEventListener('animationend', () => mascot.classList.remove('joy'));
const date = new Date();
document.querySelector('#year').textContent = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Kolkata' }).format(date);
function updateTime() { document.querySelector('#local-time').textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date()) + ' IST'; }
updateTime();
setInterval(updateTime, 60000);

const copyEmailButton = document.querySelector('#copy-email');
const contactEmail = document.querySelector('#contact-email');
const copyStatus = document.querySelector('#copy-status');
if (copyEmailButton && contactEmail && copyStatus && navigator.clipboard?.writeText) {
  copyEmailButton.hidden = false;
  let copyStatusTimeout;
  copyEmailButton.addEventListener('click', async () => {
    clearTimeout(copyStatusTimeout);
    copyStatus.textContent = '';
    copyEmailButton.disabled = true;
    copyEmailButton.querySelector('span').textContent = 'Copying…';
    try {
      await navigator.clipboard.writeText(contactEmail.getAttribute('href').slice('mailto:'.length));
      copyStatus.textContent = 'Copied. Say hello!';
      copyEmailButton.querySelector('span').textContent = 'Copied ✓';
    } catch {
      copyStatus.textContent = 'Couldn’t copy. Select the email address above.';
      copyEmailButton.querySelector('span').textContent = 'Copy email';
    } finally {
      copyEmailButton.disabled = false;
    }
    copyStatusTimeout = setTimeout(() => {
      copyStatus.textContent = '';
      copyEmailButton.querySelector('span').textContent = 'Copy email';
    }, 6000);
  });
}

// Keep selected-work motion isolated from the rest of the page.
(() => {
  const stack = document.querySelector('#work .project-stack');
  if (!stack) return;
  const steps = [...stack.querySelectorAll('.project-step')];
  const cards = steps.map(step => step.querySelector('.project-card'));
  const desktop = matchMedia('(min-width: 980px)');
  let enabled = false;
  let measureFrame;
  let motionFrame;
  let cardHeight = 0;
  let stickyTop = 0;
  let headerClearance = 0;
  let stepGap = 32;
  let normalTops = [];

  steps.forEach((step, index) => {
    step.style.setProperty('--project-index', index);
    step.style.setProperty('--project-layer', index + 1);
  });

  function updateStack() {
    motionFrame = undefined;
    if (!enabled) return;
    // Read positions before writing transforms; sticky wrappers never scale.
    const tops = steps.map(step => step.getBoundingClientRect().top);
    cards.forEach((card, index) => {
      let depth = 0;
      for (let next = index + 1; next < cards.length; next++) {
        const target = stickyTop + next * stepGap;
        depth += Math.max(0, Math.min(1, (target + cardHeight - tops[next]) / cardHeight));
      }
      card.style.setProperty('--stack-scale', (1 - depth * (desktop.matches ? .018 : .012)).toFixed(4));
    });
  }

  function scheduleMotion() {
    if (enabled && motionFrame === undefined) motionFrame = requestAnimationFrame(updateStack);
  }

  function measureStack() {
    measureFrame = undefined;
    enabled = false;
    stack.classList.remove('stack-enabled', 'stack-measuring');
    stack.style.removeProperty('--stack-card-height');
    stack.style.removeProperty('--stack-step');
    stack.style.removeProperty('--stack-runway');
    cards.forEach(card => card.style.removeProperty('--stack-scale'));
    if (reduceMotion.matches) return;
    headerClearance = Math.ceil((header?.getBoundingClientRect().bottom || 80) + (desktop.matches ? 16 : 12));
    const preferredStepGap = parseFloat(getComputedStyle(stack).getPropertyValue('--stack-preferred-step')) || 32;
    const layers = Math.max(cards.length - 1, 1);
    const bottomClearance = desktop.matches ? 16 : 12;
    const minimumStepGap = desktop.matches ? 8 : 6;
    cardHeight = Math.ceil(Math.max(...cards.map(card => card.getBoundingClientRect().height)));
    const availableStepGap = (innerHeight - cardHeight - headerClearance - bottomClearance) / layers;
    stepGap = Math.min(preferredStepGap, Math.max(minimumStepGap, availableStepGap));
    // Tight viewports use smaller tabs so all six cards can still join the stack.
    // Exceptionally tall cards begin above the viewport so their lower actions remain reachable.
    stickyTop = Math.min(headerClearance, innerHeight - cardHeight - layers * stepGap - bottomClearance);
    stack.style.setProperty('--stack-step', `${stepGap}px`);
    stack.style.setProperty('--stack-runway', `${stepGap * layers}px`);
    stack.style.setProperty('--stack-top', `${stickyTop}px`);
    stack.style.setProperty('--stack-card-height', `${cardHeight}px`);
    stack.classList.add('stack-enabled', 'stack-measuring');
    normalTops = steps.map(step => step.getBoundingClientRect().top + scrollY);
    stack.classList.remove('stack-measuring');
    enabled = true;
    updateStack();
  }

  function scheduleMeasure() {
    if (measureFrame === undefined) measureFrame = requestAnimationFrame(measureStack);
  }

  // Bring keyboard-focused controls out from underneath a later card.
  stack.addEventListener('focusin', event => {
    if (!enabled) return;
    const index = steps.indexOf(event.target.closest('.project-step'));
    if (index < 0) return;
    const target = event.target.getBoundingClientRect();
    const covered = steps.slice(index + 1).some(step => {
      const rect = step.getBoundingClientRect();
      return target.bottom > rect.top && target.top < rect.bottom;
    });
    if (covered || target.top < headerClearance || target.bottom > innerHeight - 16) {
      window.scrollTo({top: normalTops[index] - stickyTop - index * stepGap, behavior: 'instant'});
      // A tall phone card may pin above the header; reveal the focused control too.
      const focused = event.target.getBoundingClientRect();
      if (focused.top < headerClearance) {
        window.scrollTo({top: scrollY + focused.top - headerClearance, behavior: 'instant'});
      } else if (focused.bottom > innerHeight - 16) {
        window.scrollTo({top: scrollY + focused.bottom - innerHeight + 16, behavior: 'instant'});
      }
    }
  });

  addEventListener('scroll', scheduleMotion, {passive: true});
  addEventListener('resize', scheduleMeasure);
  desktop.addEventListener('change', scheduleMeasure);
  reduceMotion.addEventListener('change', scheduleMeasure);
  document.fonts?.ready.then(scheduleMeasure);
  scheduleMeasure();
})();

// A one-time entrance, with no hidden-content dependency on JavaScript.
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      card.classList.add('card-entering');
      card.addEventListener('animationend', () => card.classList.remove('card-entering'), { once: true });
      cardObserver.unobserve(card);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('[data-reveal]').forEach(card => cardObserver.observe(card));
  reduceMotion.addEventListener('change', event => {
    if (event.matches) {
      cardObserver.disconnect();
      document.querySelectorAll('.card-entering').forEach(card => card.classList.remove('card-entering'));
    }
  });
}
