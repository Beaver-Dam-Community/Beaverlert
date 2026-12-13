'use strict';

const paths = {
  book: '<path d="M3 4h6a4 4 0 0 1 3 2 4 4 0 0 1 3-2h6v15h-6a4 4 0 0 0-3 2 4 4 0 0 0-3-2H3z"/><path d="M12 6v15"/>',
  map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',
  scan: '<path d="M8 3H4v4m12-4h4v4M4 17v4h4m12-4v4h-4"/><circle cx="11" cy="11" r="4"/><path d="m14 14 3 3"/>',
  exam: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 12l2 2 4-4"/>',
  trophy: '<path d="M8 3h8v5a4 4 0 0 1-8 0zM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 12v6m-5 3 2-3h6l2 3z"/>',
  guide: '<path d="M8 3h11v18H8a3 3 0 0 1-3-3V6a3 3 0 0 0-3-3h6v15H5M11 7h5m-5 4h5m-5 4h4"/>',
  github: '<path d="M8 20c-5 2-5-3-7-3m14 6v-4c0-1 .1-2-1-3 4 0 7-2 7-6a5 5 0 0 0-1-4 5 5 0 0 0 0-4s-2 0-4 2a15 15 0 0 0-8 0C6 2 4 2 4 2a5 5 0 0 0 0 4 5 5 0 0 0-1 4c0 4 3 6 7 6-1 1-1 2-1 3v4"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="18" height="7" rx="1"/><path d="M6 6h1m-1 11h1"/>',
  swords: '<path d="m4 3 16 16m-3-1 3-3m-5 5 3-3M3 3l1 5 4-4zM20 3 4 19m3-1-3-3m5 5-3-3M21 3l-1 5-4-4z"/>',
  bell: '<path d="M5 9a7 7 0 0 1 14 0c0 7 3 7 3 9H2c0-2 3-2 3-9m5 12h4M2 8V5m20 3V5"/>',
  shield: '<path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6zM8 11l3 3 5-5"/>',
  cloud: '<path d="M6 18a5 5 0 1 1 2-10 6 6 0 0 1 11 3 4 4 0 0 1 0 8H6z"/>',
  network: '<rect x="9" y="2" width="6" height="5"/><rect x="2" y="17" width="6" height="5"/><rect x="16" y="17" width="6" height="5"/><path d="M12 7v5m-7 5v-5h14v5"/>',
  file: '<path d="M5 2h9l5 5v15H5zM14 2v6h5"/><circle cx="11" cy="13" r="2"/><path d="m13 15 2 2"/>',
  list: '<path d="m3 6 2 2 3-4m3 2h10M3 13l2 2 3-4m3 2h10M3 20l2 2 3-4m3 2h10"/>',
  text: '<path d="M8 3H4v18h4M16 3h4v18h-4M9 8h9M13 8v11m-3 0h6"/>',
  order: '<path d="M7 3v18m-4-4 4 4 4-4M17 21V3m-4 4 4-4 4 4"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="1"/><path d="M15 8V3H3v13h5"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.book}</svg>`;
let language = 'ko';
try { language = localStorage.getItem('beaverlert-language') === 'en' ? 'en' : 'ko'; } catch { /* Storage may be disabled. */ }
const t = (ko, en) => language === 'ko' ? ko : en;
const el = id => document.getElementById(id);
const command = action => `<div class="command"><span class="prompt">$</span><code>./beaverlert ${action} &lt;${t('시나리오', 'scenario')}&gt;</code><button type="button" class="copy" data-copy="${action}" aria-label="${t('명령어 복사', 'Copy command')}">${icon('copy')}</button></div>`;
const panel = (title, content, accent, right = false, dark = false) => `<article class="panel${right ? ' right' : ''}" style="--accent:${accent};--header-ink:${dark ? 'var(--ink)' : '#fff'}"><h3>${title}</h3><div class="panel-body">${content}</div></article>`;
const resource = (name, title, detail) => `<div class="resource">${icon(name)}<div><b>${title}</b><small>${detail}</small></div></div>`;
const questionType = (name, title, detail) => `<div class="question-type"><span class="type-icon">${icon(name)}</span><div><b>${title}</b><small>${detail}</small></div></div>`;
const manual = (id, number, title, left, right) => `<section id="${id}" class="manual" data-badge="${id}" aria-labelledby="${id}-title"><div class="manual-content"><header class="section-heading"><span class="section-label">MANUAL ${number}</span><h2 id="${id}-title">${title}</h2></header><div class="manual-grid">${left}${right}</div></div></section>`;
let observer;

function readProgress() {
  try {
    const value = JSON.parse(localStorage.getItem('beaverlert-progress') || 'null');
    if (!value || typeof value.scenarioTitle !== 'string' || !Array.isArray(value.questions)) return null;
    const questions = value.questions.filter(q => Number.isFinite(q.points) && q.points >= 0);
    return {
      title: value.scenarioTitle,
      total: questions.reduce((sum, q) => sum + q.points, 0),
      earned: questions.reduce((sum, q) => sum + (q.graded === true && Number.isFinite(q.awarded) ? Math.max(0, Math.min(q.points, q.awarded)) : 0), 0),
      graded: questions.filter(q => q.graded === true).length,
      count: questions.length
    };
  } catch { return null; }
}
function renderPage(page) {
  const scenarios = page === 'scenarios';
  const title = scenarios ? t('시나리오', 'Scenarios') : t('결과', 'Results');
  document.title = `Beaverlert · ${title}`;
  const progress = readProgress();
  el('page-content').innerHTML = `<header class="page-heading"><span class="section-label">BEAVERLERT / ${scenarios ? 'SCENARIOS' : 'RESULTS'}</span><h1>${title}</h1><p>${scenarios ? t('조사할 침해사고 시나리오를 선택하세요.', 'Choose an incident scenario to investigate.') : t('현재 시나리오의 채점 점수와 전체 만점을 확인하세요.', 'Review your graded score against the full score for your current scenario.')}</p></header>` + (scenarios
    ? `<section class="empty-state">${icon('map')}<h2>${t('첫 번째 시나리오를 준비하고 있어요', 'The first scenario is on its way')}</h2><p>${t('공개된 시나리오가 아직 없습니다. 준비가 완료되면 이곳에서 선택할 수 있어요.', 'No scenarios are available yet. Choose one here once it is ready.')}</p><a class="text-link" href="https://github.com/Beaver-Dam-Community/Beaverlert" target="_blank" rel="noopener noreferrer">${t('GitHub에서 개발 현황 보기', 'Follow development on GitHub')} →</a></section>`
    : `<section class="result-card"><span class="section-label">${t('현재 시나리오', 'CURRENT SCENARIO')}</span><h2 id="current-scenario"></h2><div class="result-total"><strong>${progress?.earned ?? 0}</strong><span>/ ${progress?.total ?? 0}</span></div><p class="result-caption">${t('현재 채점된 문제들의 총점 / 현재 시나리오의 전체 만점', 'Total points earned on graded questions / total possible scenario points')}</p><div class="result-count">${t('채점 완료', 'Graded')} <b>${progress?.graded ?? 0} / ${progress?.count ?? 0}</b></div>${progress ? '' : `<p>${t('아직 진행 중인 시나리오와 채점 기록이 없습니다.', 'There is no current scenario or grading history yet.')}</p><a class="button" href="scenarios.html">${t('시작하기', 'Get started')} →</a>`}</section>`);
  if (!scenarios) el('current-scenario').textContent = progress?.title || t('선택된 시나리오 없음', 'No scenario selected');
}

function render() {
  document.documentElement.lang = language;
  document.querySelector('.sidebar').setAttribute('aria-label', t('주요 메뉴', 'Main navigation'));
  document.querySelector('.skip-link').textContent = t('본문으로 건너뛰기', 'Skip to content');
  const page = document.body.dataset.page || 'home';
  const nav = [
    ['home', 'book', t('홈', 'Home'), 'index.html'],
    ['scenarios', 'map', t('시나리오', 'Scenarios'), 'scenarios.html'],
    ['results', 'trophy', t('결과', 'Results'), 'results.html']
  ];
  el('navigation').innerHTML = nav.map(([id, symbol, label, href]) => `<a class="nav-link${id === page ? ' active' : ''}" href="${href}" ${id === page ? 'aria-current="page"' : ''} aria-label="${label}"><span class="nav-cursor" aria-hidden="true">▶</span>${icon(symbol)}<span class="nav-label">${label}</span></a>`).join('') + `<a class="nav-link external" href="https://github.com/Beaver-Dam-Community/Beaverlert" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icon('github')}<span class="nav-label">GitHub</span></a>`;
  document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
  if (page !== 'home') { renderPage(page); return; }
  el('hero-title').textContent = t('무슨 일이 있었는지 밝혀내세요', 'Find out what happened.');
  el('hero-subtitle').textContent = t('클라우드 침해사고 대응 실습', 'Hands-on cloud incident response');
  const checkpoints = [
    ['home', t('인트로', 'Introduction')], ['rise', t('비버 탐정', 'Meet the detective')],
    ['scenario', t('시나리오 선정하기', 'Choose a scenario')], ['exam', t('문제 풀이하기', 'Solve the questions')],
    ['ready', t('시작하기', 'Get started')]
  ];
  el('scroll-progress').setAttribute('aria-label', t('스크롤 진행', 'Page progress'));
  el('scroll-progress').innerHTML = checkpoints.map(([id, label]) => `<a href="#${id === 'rise' ? 'home' : id}" data-checkpoint="${id}" aria-label="${label}"></a>`).join('');

  el('manual-sections').innerHTML = [
    manual('scenario', '01', t('시나리오 선정하기', 'Choose a scenario'),
      panel(t('01  시나리오란?', '01  What is a scenario?'),
        `<div class="illustration">${icon('server')}<b>+</b>${icon('swords')}</div><p>${t('의도적으로 취약하게 구성된 AWS 랩에 실제 공격 흐름을 안전하게 재현합니다.', 'Safely replay a real attack sequence in an intentionally vulnerable AWS lab.')}</p><ol class="steps detailed-steps"><li><span>1</span><div><b>${t('취약한 리소스 배포', 'Deploy vulnerable resources')}</b><small>${t('취약한 클라우드 인프라를 생성합니다. 공격을 따라갈 탐지 환경도 함께 준비하세요.', 'Deploy the vulnerable cloud infrastructure and prepare detection before the attack.')}</small></div></li><li><span>2</span><div><b>${t('공격 시나리오 재현', 'Replay the attack scenario')}</b><small>${t('공격 시나리오를 실행하고 공격자가 남긴 흔적과 흐름을 조사합니다.', 'Replay the scenario and investigate the attacker’s actions and evidence.')}</small></div></li><li><span>3</span><div><b>${t('로그와 흔적 생성', 'Generate logs and evidence')}</b><small>${t('공격자가 어떤 경로로 접근해, 어떤 행동을 했는지 로그와 이벤트의 의미를 연결하며 복원해보세요.', 'Connect logs and events to reconstruct how the attacker entered and what they did.')}</small></div></li></ol>`, 'var(--red)'),
      panel(t('02  시나리오는 어떻게 실행하나요?', '02  How do I run a scenario?'), `<p>${t('터미널에서 시나리오 이름을 지정해 인프라 구축을 차례로 실행합니다.', 'Specify the scenario name in your terminal to deploy the infrastructure and run the scenario.')}</p><h4 class="command-label"><span>▸</span>${t('인프라 생성', 'Deploy infrastructure')}</h4>${command('apply')}<h4 class="command-label"><span>▸</span>${t('공격 실행', 'Run the attack')}</h4>${command('attack')}<div class="notice small lab-notice"><span>!</span>${t('공격은 오직 생성된 실습 랩에서만 실행됩니다.', 'Only run attacks against your own deployed lab.')}</div>`, 'var(--green)', true, true)),
    manual('exam', '02', t('문제 풀이하기', 'Solve the questions'),
      panel(t('03  문제 유형', '03  Question types'), `<p>${t('조사 과정에서 얻은 근거를 바탕으로 세 가지 방식의 문제를 풉니다.', 'Use the evidence from your investigation to answer three kinds of questions.')}</p><div class="simple-types">${questionType('list', t('객관식', 'Multiple choice'), '')}${questionType('text', t('주관식', 'Short answer'), '')}${questionType('order', t('공격 타임라인 순서 맞추기', 'Order the attack timeline'), '')}</div>`, 'var(--green)'),
      `<div class="panel-stack">${panel(t('04  점수 확인', '04  Check your score'), `<p>${t('정답 여부뿐 아니라 각 이벤트가 공격 경로에서 어떤 의미인지 해설을 확인할 수 있습니다.', 'Review not only the correct answers, but also what each event means in the attack sequence.')}</p><div class="score"><span class="score-number" id="score-number">0</span><span>/ 100</span></div><span class="score-caption">${t('예시 결과', 'Example result')}</span>`, 'var(--red)', true)}${panel(t('05  비용 발생 주의', '05  Watch your cloud costs'), `<div class="notice"><span class="cost-warning">!</span>${t('실습 리소스가 남아 있으면 AWS 비용이 계속 발생할 수 있습니다.', 'AWS charges may continue while lab resources remain deployed.')}</div><p>${t('학습을 마쳤다면 아래 명령으로 모든 리소스를 제거하세요.', 'When you finish, remove all lab resources with the command below.')}</p>${command('destroy')}`, 'var(--orange)', true, true)}</div>`)
  ].join('');
  el('ready').innerHTML = `<span class="section-label">FIELD MANUAL COMPLETE</span><h2>${t('준비됐나요?', 'Ready to investigate?')}</h2><p>${t('이제 첫 번째 침해사고를 직접 조사해보세요.', 'Investigate your first cloud incident.')}</p><a class="button" href="scenarios.html"><span class="play" aria-hidden="true">▸</span>${t('시작하기', 'Get started')}</a>`;
  observeSections();
  updateScroll();
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let scoreFrame;
function countScore() {
  cancelAnimationFrame(scoreFrame);
  const target = el('score-number');
  if (reducedMotion.matches) { target.textContent = '84'; return; }
  const start = performance.now();
  const step = now => {
    target.textContent = Math.round(84 * Math.min(1, (now - start) / 1000));
    if (now - start < 1000) scoreFrame = requestAnimationFrame(step);
  };
  scoreFrame = requestAnimationFrame(step);
}
function observeSections() {
  observer?.disconnect();
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        if (entry.target.id === 'exam') countScore();
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: .16 });
  document.querySelectorAll('.manual,.ready').forEach(section => observer.observe(section));
}
const badgeMap = { scenario: ['map', 'var(--tan)'], exam: ['exam', '#e5f4ec'] };
let lastBadge = '';
function updateScroll() {
  const hero = el('home');
  if (!hero) return;
  const progress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / (hero.offsetHeight - innerHeight)));
  const scene = document.querySelector('.hero-scene');
  const mobile = innerWidth <= 760;
  const mascot = document.querySelector('.persistent-mascot');
  const mainWidth = el('main').clientWidth;
  const initialWidth = mainWidth * (mobile ? 2.25 : 1.5);
  const endWidth = Math.min(mainWidth * (mobile ? .28 : .25), 320, innerHeight * .38);
  const width = initialWidth + (endWidth - initialWidth) * progress;
  el('ready').style.setProperty('--ready-mascot-space', `${endWidth * 1199 / 1312 + 32}px`);
  mascot.style.setProperty('--beaver-width', `${width}px`);
  mascot.style.setProperty('--beaver-top', `${48 - progress * (mobile ? 30 : 8)}vh`);
  mascot.style.setProperty('--mascot-height', `${width * 1199 / 1312}px`);
  scene.style.setProperty('--hero-opacity', String(1 - progress * .84));
  scene.style.setProperty('--hero-progress', String(progress));
  scene.style.setProperty('--beaver-opacity', String(Math.max(0, (progress - .7) / .3)));
  let current = 'home';
  document.querySelectorAll('.manual').forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < innerHeight * .5 && rect.bottom > innerHeight * .3) current = section.id;
  });
  if (el('ready').getBoundingClientRect().top < innerHeight * .5) current = 'ready';
  if (current === 'ready') {
    const labelTop = el('ready').querySelector('.section-label').getBoundingClientRect().top;
    const defaultTop = innerHeight * (mobile ? .18 : .4);
    const finalTop = Math.min(defaultTop, labelTop - width * 1199 / 1312 - 32);
    mascot.style.setProperty('--beaver-top', `${Math.max(mobile ? 80 : 24, finalTop)}px`);
  }
  document.querySelectorAll('.manual').forEach(section => {
    const active = section.id === current;
    section.classList.toggle('stage-active', active);
    section.querySelector('.manual-content').inert = !active;
  });
  mascot.classList.toggle('show-badge', Boolean(badgeMap[current]));
  const checkpoint = current === 'home' && progress > .45 ? 'rise' : current;
  document.querySelectorAll('[data-checkpoint]').forEach(link => {
    const active = link.dataset.checkpoint === checkpoint;
    if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
  });
  if (current !== lastBadge && badgeMap[current]) {
    const [symbol, color] = badgeMap[current];
    document.querySelector('.mascot-badge').innerHTML = icon(symbol);
    document.querySelector('.mascot-badge').style.background = color;
    lastBadge = current;
  }

}
let scheduled = false;
addEventListener('scroll', () => {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(() => { updateScroll(); scheduled = false; });
  }
}, { passive: true });
addEventListener('resize', updateScroll);
let toastTimer;
function toast(message) {
  el('toast').textContent = message;
  el('toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el('toast').classList.remove('show'), 2600);
}
document.addEventListener('click', async event => {
  if (event.target.closest('[data-checkpoint="rise"]')) {
    event.preventDefault();
    const hero = el('home');
    window.scrollTo({ top: hero.offsetTop + (hero.offsetHeight - innerHeight) * .9, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    return;
  }
  const languageButton = event.target.closest('[data-lang]');
  if (languageButton) {
    language = languageButton.dataset.lang;
    try { localStorage.setItem('beaverlert-language', language); } catch { /* Optional persistence. */ }
    render();
    return;
  }
  const copyButton = event.target.closest('[data-copy]');
  if (copyButton) {
    const text = `./beaverlert ${copyButton.dataset.copy} <${t('시나리오', 'scenario')}>`;
    try { await navigator.clipboard.writeText(text); toast(t('명령어를 복사했습니다.', 'Command copied.')); }
    catch { toast(t('복사할 수 없습니다. 명령어를 직접 선택해 복사해 주세요.', 'Clipboard unavailable. Select and copy the command manually.')); }
  }
});

render();
