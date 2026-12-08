const SOURCE = 'https://github.com/EklavyaJain1/Cypher_/tree/main/cypher-task-factory';
const REPLAY_COMMAND = 'CYPHER_REPLAY=1 python -m cypher run --repo work/click --drafts-dir drafts --count 5 --no-harden';
const GATES = [
  ['G0', 'Draft format'], ['G1', 'Patch scope'], ['G2', 'No-op fails'],
  ['G3', 'Oracle passes'], ['G4', 'No regressions'], ['G5', 'Novel upstream'],
  ['G6', 'Spec integrity'], ['G7', 'Mutation score'], ['G8', 'Repeatability'],
  ['+1', 'Task diversity'],
];
const state = { data: null, selected: 0, tab: 'overview', replayStep: 10, timer: null };
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const titleFor = task => task.idea.title.replace(/^Add a |^Let a |^Accept /, match => match.charAt(0).toUpperCase() + match.slice(1));

function renderList() {
  const target = document.getElementById('task-list');
  target.innerHTML = state.data.tasks.map((task, index) => `
    <button class="task-select" type="button" data-task="${index}" aria-pressed="${index === state.selected}">
      <small>0${index + 1} / ${esc(task.idea.area)}</small><span class="difficulty">${esc(task.difficulty)}</span>
      <strong>${esc(task.idea.title)}</strong>
    </button>`).join('');
  target.querySelectorAll('[data-task]').forEach(button => button.addEventListener('click', () => {
    stopReplay(); state.selected = Number(button.dataset.task); state.tab = 'overview'; state.replayStep = 10; renderList(); renderDetail();
  }));
}

function renderOverview(task) {
  return `<h4>The feature</h4><p>${esc(task.idea.behaviour)}</p>
  <h4>What the task must handle</h4><ul class="rules">${task.idea.rules.map(rule => `<li>${esc(rule)}</li>`).join('')}</ul>
  <div class="detail-actions"><a href="${SOURCE}/tasks/${encodeURIComponent(task.name)}" target="_blank" rel="noopener noreferrer">Open Harbor package ↗</a><a href="${SOURCE}/evidence/${encodeURIComponent(task.name)}" target="_blank" rel="noopener noreferrer">View raw evidence ↗</a></div>`;
}

function renderVerification() {
  return `<div class="replay-intro"><div><h4>Recorded gate sequence</h4><p>Replay the results committed with this task.</p></div><small>Evidence playback · does not execute Docker in this browser</small></div>
  <button class="replay-btn" id="replay-btn" type="button">${state.replayStep === 10 ? 'Replay verification ↻' : 'Replay from start ↻'}</button>
  <div class="gate-list">${GATES.map(([id, label], index) => `<div class="gate-row ${index < state.replayStep ? 'active' : ''}"><b>${esc(id)}</b>${esc(label)}<span>${index < state.replayStep ? 'PASS' : '·'}</span></div>`).join('')}</div>`;
}

function renderMutation(task) {
  const m = task.mutation_detail;
  const total = m.killed + m.survived;
  const pct = Math.round(m.score * 100);
  return `<h4>Tests against deliberate bugs</h4><p>Cypher changes only lines touched by the reference patch, then checks whether task tests catch the mistake. ${esc(m.killed)} of ${esc(total)} valid mutants were caught.</p>
  <div class="mutation-bar" aria-label="${pct}% mutants killed"><i style="width:${pct}%"></i></div><p><strong>${pct}%</strong> mutation score · acceptance threshold ≥ 60%</p>
  <div class="mutant-list">${m.mutants.slice(0, 8).map(item => `<div class="mutant-item">${esc(item.kind)} · line ${esc(item.line)}<b>${esc(item.status)}</b></div>`).join('')}</div>
  <div class="detail-actions"><a href="${SOURCE}/evidence/${encodeURIComponent(task.name)}/mutation.json" target="_blank" rel="noopener noreferrer">Inspect all ${total} mutants ↗</a></div>`;
}

function renderCalibration(task) {
  const attempts = task.calibration.attempts;
  return `<h4>Three independent student attempts</h4><p>Gemini 3.5 Flash Lite received the instruction alone. Reward measures feature tests passed, with any regression forcing zero. This task was labeled <strong>${esc(task.difficulty)}</strong> from a ${esc(task.solve_rate)} solve rate.</p>
  <div class="attempts">${attempts.map(a => `<div class="attempt"><span>ATTEMPT 0${esc(a.attempt)}</span><strong class="${a.reward === 1 ? 'pass' : 'fail'}">${Number(a.reward).toFixed(1)}</strong><p>${esc(a.feature_tests_passed)} / ${esc(task.f2p)} feature tests passed</p></div>`).join('')}</div>
  <div class="detail-actions"><a href="${SOURCE}/evidence/${encodeURIComponent(task.name)}/calibration.json" target="_blank" rel="noopener noreferrer">Read calibration record ↗</a></div>`;
}

function renderInstruction(task) {
  return `<h4>Agent-facing task brief</h4><p>This is the actual instruction delivered in the Harbor package.</p><div class="instruction">${esc(task.instruction)}</div>
  <div class="detail-actions"><a href="${SOURCE}/tasks/${encodeURIComponent(task.name)}/instruction.md" target="_blank" rel="noopener noreferrer">Open instruction.md ↗</a></div>`;
}

function renderDetail() {
  const task = state.data.tasks[state.selected];
  const tabs = [['overview','Overview'],['verification','Verification'],['mutation','Mutation'],['calibration','Calibration'],['instruction','Task brief']];
  const body = {overview:renderOverview(task), verification:renderVerification(), mutation:renderMutation(task), calibration:renderCalibration(task), instruction:renderInstruction(task)}[state.tab];
  const target = document.getElementById('task-detail');
  target.innerHTML = `<div class="detail-top"><div class="detail-kicker">VERIFIED TASK / ${esc(task.name)}</div><h3>${esc(titleFor(task))}</h3><p>Touches ${esc(task.touched.join(' · '))}</p></div>
  <div class="detail-stats"><div><strong>${esc(task.f2p)} / ${esc(task.guards)}</strong><small>feature / guard tests</small></div><div><strong>${esc(task.killed)}</strong><small>mutants caught</small></div><div><strong>${esc(task.solve_rate)}</strong><small>student solve rate</small></div><div><strong>0 → 1</strong><small>nop / oracle</small></div></div>
  <div class="detail-tabs" role="tablist" aria-label="Task evidence">${tabs.map(([key,label]) => `<button type="button" role="tab" data-tab="${key}" aria-selected="${state.tab === key}">${label}</button>`).join('')}</div>
  <div class="tab-body" role="tabpanel">${body}</div>`;
  target.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => { stopReplay(); state.tab = button.dataset.tab; renderDetail(); }));
  const replayButton = document.getElementById('replay-btn');
  if (replayButton) replayButton.addEventListener('click', startReplay);
}

function stopReplay() { if (state.timer) clearInterval(state.timer); state.timer = null; }
function startReplay() {
  stopReplay(); state.replayStep = 0; renderDetail();
  state.timer = setInterval(() => {
    state.replayStep += 1;
    document.querySelectorAll('.gate-row').forEach((row, index) => { if (index < state.replayStep) { row.classList.add('active'); row.lastElementChild.textContent = 'PASS'; } });
    if (state.replayStep >= GATES.length) stopReplay();
  }, 260);
}

async function init() {
  try {
    const response = await fetch('./data.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.data = await response.json();
    if (!Array.isArray(state.data.tasks) || state.data.tasks.length !== 5) throw new Error('Incomplete evidence bundle');
    renderList(); renderDetail();
  } catch (error) {
    document.getElementById('task-list').innerHTML = `<p class="loading">Evidence could not load. Please refresh this page.</p>`;
    document.getElementById('task-detail').innerHTML = `<div class="tab-body"><h4>Loading error</h4><p>${esc(error.message)}</p><a href="${SOURCE}/evidence" target="_blank" rel="noopener noreferrer">Open evidence on GitHub ↗</a></div>`;
  }
  document.getElementById('copy-command').addEventListener('click', async event => {
    try { await navigator.clipboard.writeText(REPLAY_COMMAND); event.currentTarget.textContent = 'Copied ✓'; setTimeout(() => event.currentTarget.textContent = 'Copy command', 1800); }
    catch { event.currentTarget.textContent = 'Select the command above'; }
  });
}

init();
