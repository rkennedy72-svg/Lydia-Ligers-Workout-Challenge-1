import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
/* Thius is fine: https://github.com/hannoeru/vite-plugin-pages/issues/120 */
/** @ts-ignore */
import routes from "~react-pages";

function App() {
  return <Suspense fallback={<p>Loading...</p>}>{useRoutes(routes)}</Suspense>;
}

export default App;
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>The Wine Challenge 🍷</title>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
  :root {
    --bg: #0d0d0d;
    --surface: #181818;
    --surface2: #222222;
    --border: #2e2e2e;
    --wine: #9b2335;
    --wine-light: #c0392b;
    --gold: #d4a843;
    --green: #2ecc71;
    --text: #f0ece6;
    --muted: #888;
    --danger: #e74c3c;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    padding: 0;
  }

  /* Grain overlay */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
    opacity: 0.4;
  }

  .container { max-width: 960px; margin: 0 auto; padding: 0 20px; position: relative; z-index: 1; }

  /* Header */
  header {
    padding: 40px 20px 0;
    text-align: center;
    position: relative;
    z-index: 1;
  }

  .header-eyebrow {
    font-size: 11px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: var(--wine-light);
    margin-bottom: 8px;
  }

  header h1 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(52px, 10vw, 90px);
    letter-spacing: 3px;
    line-height: 1;
    background: linear-gradient(135deg, var(--text) 40%, var(--wine-light) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .header-sub {
    font-size: 13px;
    color: var(--muted);
    margin-top: 8px;
    letter-spacing: 1px;
  }

  .week-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 100px;
    padding: 8px 18px;
    font-size: 13px;
    color: var(--muted);
    margin: 24px auto 0;
  }

  .week-badge span { color: var(--gold); font-weight: 600; }

  /* Week nav */
  .week-nav {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 16px;
    margin: 20px 0 30px;
  }

  .week-nav button {
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text);
    width: 36px; height: 36px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 16px;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
  }

  .week-nav button:hover { border-color: var(--wine); color: var(--wine-light); }
  .week-nav .week-label { font-size: 14px; color: var(--muted); min-width: 180px; text-align: center; }

  /* Leaderboard strip */
  .leaderboard {
    display: flex;
    gap: 10px;
    margin-bottom: 40px;
    overflow-x: auto;
    padding-bottom: 4px;
  }

  .lb-card {
    flex: 1;
    min-width: 140px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 18px 16px;
    text-align: center;
    position: relative;
    transition: transform 0.2s;
  }

  .lb-card:hover { transform: translateY(-2px); }
  .lb-card.winner { border-color: var(--gold); }
  .lb-card.at-risk { border-color: var(--danger); }

  .lb-crown { font-size: 18px; margin-bottom: 4px; }
  .lb-name { font-size: 13px; font-weight: 600; margin-bottom: 6px; }
  .lb-streak {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 36px;
    line-height: 1;
    color: var(--gold);
  }
  .lb-streak-label { font-size: 10px; color: var(--muted); letter-spacing: 1px; text-transform: uppercase; }
  .lb-status {
    display: inline-block;
    margin-top: 8px;
    padding: 2px 10px;
    border-radius: 100px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
  }
  .status-on-track { background: rgba(46,204,113,0.15); color: var(--green); }
  .status-at-risk { background: rgba(231,76,60,0.15); color: var(--danger); }
  .status-complete { background: rgba(212,168,67,0.15); color: var(--gold); }
  .status-broken { background: rgba(155,35,53,0.2); color: var(--wine-light); }

  /* Player sections */
  .players-grid { display: grid; gap: 20px; }

  .player-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    overflow: hidden;
    transition: border-color 0.2s;
  }

  .player-card:hover { border-color: #3e3e3e; }

  .player-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 24px 16px;
    border-bottom: 1px solid var(--border);
    gap: 12px;
    flex-wrap: wrap;
  }

  .player-info { display: flex; align-items: center; gap: 14px; }

  .player-avatar {
    width: 44px; height: 44px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }

  .player-name { font-weight: 600; font-size: 16px; }
  .player-goal { font-size: 12px; color: var(--muted); margin-top: 2px; }

  .player-stats {
    display: flex;
    gap: 20px;
    align-items: center;
  }

  .stat-pill {
    text-align: center;
  }

  .stat-pill .val {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 22px;
    line-height: 1;
    color: var(--gold);
  }

  .stat-pill .val.good { color: var(--green); }
  .stat-pill .val.bad { color: var(--danger); }

  .stat-pill .lbl {
    font-size: 9px;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-top: 2px;
  }

  /* Progress bar */
  .progress-row {
    padding: 12px 24px 16px;
    border-bottom: 1px solid var(--border);
  }

  .progress-labels {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--muted);
    margin-bottom: 6px;
  }

  .progress-bar {
    height: 6px;
    background: var(--surface2);
    border-radius: 100px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    border-radius: 100px;
    transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
  }

  /* Day grid */
  .days-section { padding: 16px 24px 20px; }
  .days-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 14px;
  }

  .days-title { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: var(--muted); }

  .days-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 8px;
  }

  .day-cell {
    aspect-ratio: 1;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    border: 1.5px solid var(--border);
    background: var(--surface2);
    transition: all 0.15s;
    position: relative;
    gap: 2px;
  }

  .day-cell:hover:not(.future) { border-color: #555; transform: scale(1.05); }

  .day-cell.logged {
    background: rgba(46,204,113,0.12);
    border-color: var(--green);
  }

  .day-cell.partial {
    background: rgba(212,168,67,0.1);
    border-color: var(--gold);
  }

  .day-cell.today {
    border-color: var(--wine-light);
    box-shadow: 0 0 0 2px rgba(192,57,43,0.2);
  }

  .day-cell.future {
    opacity: 0.3;
    cursor: default;
  }

  .day-name { font-size: 9px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.5px; }
  .day-num { font-size: 13px; font-weight: 600; }
  .day-check { font-size: 14px; }

  /* Log modal */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.75);
    backdrop-filter: blur(4px);
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeIn 0.15s ease;
  }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 24px;
    padding: 32px;
    width: 100%;
    max-width: 420px;
    animation: slideUp 0.2s ease;
  }

  @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

  .modal h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 32px;
    letter-spacing: 1px;
    margin-bottom: 4px;
  }

  .modal-sub { font-size: 13px; color: var(--muted); margin-bottom: 24px; }

  .field { margin-bottom: 20px; }
  .field label { display: block; font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }

  .field input[type="number"], .field input[type="text"], .field input[type="range"] {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 12px 14px;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    outline: none;
    transition: border-color 0.2s;
  }

  .field input:focus { border-color: var(--wine-light); }

  .field input[type="range"] {
    padding: 8px 14px;
    cursor: pointer;
    accent-color: var(--wine-light);
  }

  .range-val { text-align: right; font-size: 13px; color: var(--gold); font-weight: 600; margin-top: 4px; }

  .toggle-row {
    display: flex;
    gap: 10px;
  }

  .toggle-btn {
    flex: 1;
    padding: 12px;
    border-radius: 10px;
    border: 1.5px solid var(--border);
    background: var(--surface2);
    color: var(--muted);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.15s;
    font-weight: 500;
  }

  .toggle-btn.active {
    border-color: var(--green);
    background: rgba(46,204,113,0.1);
    color: var(--green);
  }

  .modal-actions {
    display: flex;
    gap: 10px;
    margin-top: 24px;
  }

  .btn-cancel {
    flex: 1;
    padding: 13px;
    border-radius: 12px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    cursor: pointer;
    transition: all 0.15s;
  }

  .btn-cancel:hover { border-color: #555; color: var(--text); }

  .btn-save {
    flex: 2;
    padding: 13px;
    border-radius: 12px;
    border: none;
    background: var(--wine);
    color: white;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s;
  }

  .btn-save:hover { background: var(--wine-light); }

  /* Setup modal */
  .setup-modal { max-width: 480px; }
  .setup-modal h2 { font-size: 26px; }

  .player-setup-row {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 16px;
    padding: 16px;
    background: var(--surface2);
    border-radius: 14px;
    border: 1px solid var(--border);
  }

  .player-setup-row .emoji { font-size: 24px; }

  .setup-fields { flex: 1; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
  .setup-fields input {
    width: 100%;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 8px 10px;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    outline: none;
  }
  .setup-fields input:focus { border-color: var(--wine-light); }
  .setup-fields .field-hint { font-size: 9px; color: var(--muted); text-align: center; margin-top: 3px; text-transform: uppercase; letter-spacing: 0.5px; }

  /* Wine alert */
  .wine-banner {
    background: linear-gradient(135deg, rgba(155,35,53,0.2), rgba(192,57,43,0.1));
    border: 1px solid rgba(155,35,53,0.4);
    border-radius: 16px;
    padding: 20px 24px;
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 30px;
  }

  .wine-banner .icon { font-size: 32px; }
  .wine-banner .msg { font-size: 14px; color: var(--text); }
  .wine-banner .msg strong { color: var(--wine-light); }

  /* Streak fire */
  .streak-fire { font-size: 12px; margin-left: 2px; }

  footer {
    text-align: center;
    padding: 40px 20px;
    font-size: 11px;
    color: #444;
    letter-spacing: 1px;
    position: relative;
    z-index: 1;
  }

  @media (max-width: 600px) {
    .days-grid { gap: 5px; }
    .player-stats { gap: 12px; }
    .setup-fields { grid-template-columns: 1fr 1fr; }
  }
</style>
</head>
<body>

<header class="container">
  <div class="header-eyebrow">🍷 Stake: One bottle of wine</div>
  <h1>The Wine Challenge</h1>
  <div class="header-sub">Break your streak, buy the wine.</div>
  <div class="week-badge">Week <span id="weekNum">—</span> &nbsp;·&nbsp; <span id="weekRange">—</span></div>
</header>

<div class="container" style="margin-top: 32px;">
  <div id="wineBanner"></div>
  <div class="leaderboard" id="leaderboard"></div>
  <div class="players-grid" id="playersGrid"></div>

  <div style="text-align:center; margin-top: 30px;">
    <button onclick="openSetup()" style="background:transparent; border:1px solid var(--border); color:var(--muted); padding: 10px 20px; border-radius: 100px; font-family: 'DM Sans', sans-serif; font-size:13px; cursor:pointer; letter-spacing:0.5px;">⚙️ Edit Players & Goals</button>
  </div>
</div>

<footer class="container">
  WORKOUT CHALLENGE · TRACK · COMPETE · DON'T LOSE
</footer>

<!-- Log Workout Modal -->
<div class="modal-overlay" id="logModal" style="display:none;">
  <div class="modal">
    <h2 id="logTitle">Log Workout</h2>
    <div class="modal-sub" id="logSub">Mark this day complete</div>
    <div class="field">
      <label>Did you work out?</label>
      <div class="toggle-row">
        <button class="toggle-btn active" id="toggleYes" onclick="setWorkedOut(true)">✅ Yes!</button>
        <button class="toggle-btn" id="toggleNo" onclick="setWorkedOut(false)">❌ Nope</button>
      </div>
    </div>
    <div id="minutesField" class="field">
      <label>Minutes worked out</label>
      <input type="range" id="minutesSlider" min="0" max="120" step="5" value="30" oninput="updateSlider()">
      <div class="range-val"><span id="minutesVal">30</span> min</div>
    </div>
    <div class="modal-actions">
      <button class="btn-cancel" onclick="closeModal()">Cancel</button>
      <button class="btn-save" onclick="saveLog()">Save</button>
    </div>
  </div>
</div>

<!-- Setup Modal -->
<div class="modal-overlay" id="setupModal" style="display:none;">
  <div class="modal setup-modal">
    <h2>⚙️ Players & Goals</h2>
    <div class="modal-sub">Set each person's weekly targets</div>
    <div id="setupRows"></div>
    <div class="modal-actions">
      <button class="btn-cancel" onclick="closeSetup()">Cancel</button>
      <button class="btn-save" onclick="saveSetup()">Save Changes</button>
    </div>
  </div>
</div>

<script>
// ---- State ----
const STORAGE_KEY = 'wine_challenge_v3';
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const AVATARS = ['🦁','🐯','🦊','🐻','🦅','🐺'];
const COLORS = ['#9b2335','#d4a843','#2ecc71','#3498db'];

const defaultPlayers = [
  { id:1, name:'Player 1', emoji:'🦁', goalWorkouts:4, goalMinutes:150, color: COLORS[0] },
  { id:2, name:'Player 2', emoji:'🐯', goalWorkouts:3, goalMinutes:120, color: COLORS[1] },
  { id:3, name:'Player 3', emoji:'🦊', goalWorkouts:5, goalMinutes:200, color: COLORS[2] },
  { id:4, name:'Player 4', emoji:'🐻', goalWorkouts:4, goalMinutes:160, color: COLORS[3] },
];

function loadState() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    return s ? JSON.parse(s) : null;
  } catch { return null; }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState() || {
  players: defaultPlayers,
  logs: {}, // { "playerId_YYYY-MM-DD": { done: bool, minutes: int } }
  streaks: {}, // { playerId: { current: int, broken: bool } }
};

// ---- Date Helpers ----
function today() {
  return new Date().toISOString().slice(0,10);
}

function getWeekStart(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() - d.getDay() + offset * 7);
  d.setHours(0,0,0,0);
  return d;
}

let weekOffset = 0;

function getWeekDays(offset = 0) {
  const start = getWeekStart(offset);
  return Array.from({length:7}, (_,i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d.toISOString().slice(0,10);
  });
}

function formatDateRange(days) {
  const fmt = d => {
    const [y,m,day] = d.split('-');
    return `${parseInt(m)}/${parseInt(day)}`;
  };
  return `${fmt(days[0])} – ${fmt(days[6])}`;
}

function getWeekNumber(date) {
  const d = new Date(date);
  d.setHours(0,0,0,0);
  d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7);
  const week1 = new Date(d.getFullYear(), 0, 4);
  return 1 + Math.round(((d - week1) / 86400000 - 3 + (week1.getDay() + 6) % 7) / 7);
}

// ---- Streak Calculation ----
function calcStreak(playerId) {
  let streak = 0;
  let broken = false;
  const td = today();

  // Count back from yesterday (today isn't done yet, don't break for it)
  let checkDate = new Date();
  checkDate.setDate(checkDate.getDate() - 1);

  for (let i = 0; i < 365; i++) {
    const dateStr = checkDate.toISOString().slice(0,10);
    const log = state.logs[`${playerId}_${dateStr}`];

    // We check weekly goal completion for each past week
    // For simplicity, streak = consecutive weeks where weekly goal was met
    break;
  }

  // Calculate as consecutive weeks with goal met
  let w = 0;
  while (true) {
    const days = getWeekDays(w);
    // Don't count current week if not over
    const isCurrentWeek = w === 0;
    const player = state.players.find(p => p.id === playerId);
    if (!player) break;

    const daysWithWorkouts = days.filter(d => {
      const log = state.logs[`${playerId}_${d}`];
      return log && log.done;
    });
    const totalMins = days.reduce((sum, d) => {
      const log = state.logs[`${playerId}_${d}`];
      return sum + (log && log.done ? (log.minutes || 0) : 0);
    }, 0);

    const weekMet = daysWithWorkouts.length >= player.goalWorkouts &&
                    totalMins >= player.goalMinutes;

    if (isCurrentWeek) {
      // Don't break streak for current in-progress week
      break;
    }

    if (weekMet) {
      streak++;
      w--;
    } else {
      broken = streak > 0; // only broken if had a streak
      break;
    }

    if (w < -52) break;
  }

  return { current: streak, broken };
}

function getWeekProgress(playerId, offset = 0) {
  const days = getWeekDays(offset);
  const player = state.players.find(p => p.id === playerId);
  const daysWithWorkouts = days.filter(d => {
    const log = state.logs[`${playerId}_${d}`];
    return log && log.done;
  });
  const totalMins = days.reduce((sum, d) => {
    const log = state.logs[`${playerId}_${d}`];
    return sum + (log && log.done ? (log.minutes || 0) : 0);
  }, 0);
  return {
    workouts: daysWithWorkouts.length,
    minutes: totalMins,
    workoutGoalMet: daysWithWorkouts.length >= player.goalWorkouts,
    minuteGoalMet: totalMins >= player.goalMinutes,
    goalMet: daysWithWorkouts.length >= player.goalWorkouts && totalMins >= player.goalMinutes
  };
}

// ---- Rendering ----
function render() {
  const days = getWeekDays(weekOffset);
  const weekStart = getWeekStart(weekOffset);
  const wn = getWeekNumber(weekStart.toISOString().slice(0,10));

  document.getElementById('weekNum').textContent = wn;
  document.getElementById('weekRange').textContent = formatDateRange(days);

  renderLeaderboard();
  renderPlayers(days);
  renderWineBanner();
}

function renderLeaderboard() {
  const lb = document.getElementById('leaderboard');
  const sorted = [...state.players].sort((a,b) => {
    const sa = calcStreak(a.id).current;
    const sb = calcStreak(b.id).current;
    return sb - sa;
  });

  lb.innerHTML = sorted.map((p, i) => {
    const streak = calcStreak(p.id);
    const prog = getWeekProgress(p.id, 0);
    let statusClass = 'status-on-track', statusLabel = 'On Track';

    if (streak.broken) { statusClass = 'status-broken'; statusLabel = '🍷 Buy Wine'; }
    else if (prog.goalMet) { statusClass = 'status-complete'; statusLabel = 'Week Done!'; }
    else if (prog.workouts < Math.floor(p.goalWorkouts * 0.5)) { statusClass = 'status-at-risk'; statusLabel = 'At Risk'; }

    return `
      <div class="lb-card ${i === 0 ? 'winner' : ''} ${streak.broken ? 'at-risk' : ''}">
        <div class="lb-crown">${i === 0 ? '👑' : p.emoji}</div>
        <div class="lb-name">${p.name}</div>
        <div class="lb-streak">${streak.current}</div>
        <div class="lb-streak-label">week streak</div>
        <div><span class="lb-status ${statusClass}">${statusLabel}</span></div>
      </div>`;
  }).join('');
}

function renderWineBanner() {
  const banner = document.getElementById('wineBanner');
  const broken = state.players.filter(p => calcStreak(p.id).broken);
  if (broken.length > 0) {
    banner.innerHTML = `
      <div class="wine-banner">
        <div class="icon">🍷</div>
        <div class="msg"><strong>${broken.map(p=>p.name).join(', ')}</strong> broke their streak! Time to send a bottle of wine! 🎉</div>
      </div>`;
  } else {
    banner.innerHTML = '';
  }
}

function renderPlayers(days) {
  const grid = document.getElementById('playersGrid');
  const todayStr = today();

  grid.innerHTML = state.players.map(player => {
    const prog = getWeekProgress(player.id, weekOffset);
    const streak = calcStreak(player.id);

    const workoutPct = Math.min(100, (prog.workouts / player.goalWorkouts) * 100);
    const minPct = Math.min(100, (prog.minutes / player.goalMinutes) * 100);

    const dayCells = days.map(dateStr => {
      const log = state.logs[`${player.id}_${dateStr}`];
      const isFuture = dateStr > todayStr;
      const isToday = dateStr === todayStr;
      const dayOfWeek = new Date(dateStr + 'T12:00:00').getDay();
      const dayNum = parseInt(dateStr.slice(8));

      let cls = 'day-cell';
      if (log?.done) cls += ' logged';
      else if (log && !log.done) cls += '';
      if (isToday) cls += ' today';
      if (isFuture) cls += ' future';

      const icon = log?.done ? '✓' : (isToday ? '·' : '');
      const clickable = !isFuture;

      return `<div class="${cls}" ${clickable ? `onclick="openLog(${player.id}, '${dateStr}')"` : ''} title="${dateStr}">
        <div class="day-name">${DAYS[dayOfWeek]}</div>
        <div class="day-num">${dayNum}</div>
        <div class="day-check">${icon}</div>
      </div>`;
    }).join('');

    const workoutColor = prog.workoutGoalMet ? 'var(--green)' : (prog.workouts / player.goalWorkouts > 0.6 ? 'var(--gold)' : 'var(--wine-light)');
    const minColor = prog.minuteGoalMet ? 'var(--green)' : (prog.minutes / player.goalMinutes > 0.6 ? 'var(--gold)' : 'var(--wine-light)');

    return `
      <div class="player-card">
        <div class="player-header">
          <div class="player-info">
            <div class="player-avatar" style="background: ${player.color}22; border: 2px solid ${player.color}44;">${player.emoji}</div>
            <div>
              <div class="player-name">${player.name}</div>
              <div class="player-goal">${player.goalWorkouts}x/wk · ${player.goalMinutes} min/wk</div>
            </div>
          </div>
          <div class="player-stats">
            <div class="stat-pill">
              <div class="val ${prog.workoutGoalMet ? 'good' : ''}">${prog.workouts}/${player.goalWorkouts}</div>
              <div class="lbl">Workouts</div>
            </div>
            <div class="stat-pill">
              <div class="val ${prog.minuteGoalMet ? 'good' : ''}">${prog.minutes}/${player.goalMinutes}</div>
              <div class="lbl">Minutes</div>
            </div>
            <div class="stat-pill">
              <div class="val" style="color: var(--gold)">${streak.current}<span class="streak-fire">${streak.current >= 3 ? '🔥' : ''}</span></div>
              <div class="lbl">Streak</div>
            </div>
          </div>
        </div>
        <div class="progress-row">
          <div class="progress-labels"><span>Workouts ${prog.workouts}/${player.goalWorkouts}</span><span>${Math.round(workoutPct)}%</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${workoutPct}%; background:${workoutColor};"></div></div>
          <div style="height:8px;"></div>
          <div class="progress-labels"><span>Minutes ${prog.minutes}/${player.goalMinutes}</span><span>${Math.round(minPct)}%</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${minPct}%; background:${minColor};"></div></div>
        </div>
        <div class="days-section">
          <div class="days-header">
            <div class="days-title">This Week</div>
            ${weekOffset === 0 ? '<div style="font-size:11px;color:var(--muted)">Tap a day to log</div>' : ''}
          </div>
          <div class="days-grid">${dayCells}</div>
        </div>
      </div>`;
  }).join('');
}

// ---- Modal Logic ----
let activeLog = { playerId: null, date: null, workedOut: true };

function openLog(playerId, date) {
  const player = state.players.find(p => p.id === playerId);
  const existing = state.logs[`${playerId}_${date}`];
  const [y,m,d] = date.split('-');
  const dayOfWeek = new Date(date + 'T12:00:00').getDay();

  activeLog = { playerId, date, workedOut: existing ? existing.done : true };

  document.getElementById('logTitle').textContent = `${player.emoji} ${player.name}`;
  document.getElementById('logSub').textContent = `${DAYS[dayOfWeek]}, ${parseInt(m)}/${parseInt(d)}`;

  const slider = document.getElementById('minutesSlider');
  slider.value = existing?.minutes ?? 30;
  document.getElementById('minutesVal').textContent = slider.value;

  setWorkedOut(existing ? existing.done : true);
  document.getElementById('logModal').style.display = 'flex';
}

function setWorkedOut(val) {
  activeLog.workedOut = val;
  document.getElementById('toggleYes').className = 'toggle-btn' + (val ? ' active' : '');
  document.getElementById('toggleNo').className = 'toggle-btn' + (!val ? ' active' : '');
  document.getElementById('minutesField').style.opacity = val ? '1' : '0.4';
  document.getElementById('minutesField').style.pointerEvents = val ? 'auto' : 'none';
}

function updateSlider() {
  document.getElementById('minutesVal').textContent = document.getElementById('minutesSlider').value;
}

function saveLog() {
  const key = `${activeLog.playerId}_${activeLog.date}`;
  state.logs[key] = {
    done: activeLog.workedOut,
    minutes: activeLog.workedOut ? parseInt(document.getElementById('minutesSlider').value) : 0
  };
  saveState();
  closeModal();
  render();
}

function closeModal() {
  document.getElementById('logModal').style.display = 'none';
}

// ---- Setup ----
function openSetup() {
  const rows = document.getElementById('setupRows');
  rows.innerHTML = state.players.map((p, i) => `
    <div class="player-setup-row">
      <div class="emoji">${p.emoji}</div>
      <div style="flex:1;">
        <div class="setup-fields">
          <div>
            <input type="text" id="sname_${p.id}" value="${p.name}" placeholder="Name">
            <div class="field-hint">Name</div>
          </div>
          <div>
            <input type="number" id="sworkouts_${p.id}" value="${p.goalWorkouts}" min="1" max="7">
            <div class="field-hint">Days/Week</div>
          </div>
          <div>
            <input type="number" id="smins_${p.id}" value="${p.goalMinutes}" min="10" max="600" step="10">
            <div class="field-hint">Min/Week</div>
          </div>
        </div>
      </div>
    </div>`).join('');
  document.getElementById('setupModal').style.display = 'flex';
}

function saveSetup() {
  state.players.forEach(p => {
    p.name = document.getElementById(`sname_${p.id}`)?.value || p.name;
    p.goalWorkouts = parseInt(document.getElementById(`sworkouts_${p.id}`)?.value) || p.goalWorkouts;
    p.goalMinutes = parseInt(document.getElementById(`smins_${p.id}`)?.value) || p.goalMinutes;
  });
  saveState();
  closeSetup();
  render();
}

function closeSetup() {
  document.getElementById('setupModal').style.display = 'none';
}

// Week navigation
document.querySelector('.container').insertAdjacentHTML('afterbegin', `
  <div class="week-nav" style="display:none;" id="weekNav">
    <button onclick="changeWeek(-1)">‹</button>
    <div class="week-label" id="weekNavLabel"></div>
    <button onclick="changeWeek(1)">›</button>
  </div>`);

// Add week nav after header
const weekNav = document.getElementById('weekNav');
weekNav.style.display = 'flex';

function changeWeek(dir) {
  weekOffset = Math.min(0, weekOffset + dir);
  render();
}

// Close modals on overlay click
document.getElementById('logModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
document.getElementById('setupModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeSetup(); });

// Init
render();
</script>
</body>
</html>
