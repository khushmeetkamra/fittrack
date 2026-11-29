// Exercise library and initial data
const LIBRARY = [
    { name: 'Barbell Bench Press', split: 'push', target: 'Chest' },
    { name: 'Shoulder Press', split: 'push', target: 'Shoulders' },
    { name: 'Lat Pulldown', split: 'pull', target: 'Back' },
    { name: 'Bicep Curls', split: 'pull', target: 'Biceps' },
    { name: 'Barbell Squat', split: 'legs', target: 'Quads & Glutes' },
    { name: 'Calf Raises', split: 'legs', target: 'Calves' }
];

let plans = [
    { day: 'Monday', name: 'Barbell Bench Press', sets: '3 x 10', done: false },
    { day: 'Monday', name: 'Shoulder Press', sets: '3 x 12', done: false },
    { day: 'Wednesday', name: 'Lat Pulldown', sets: '3 x 10', done: false },
    { day: 'Friday', name: 'Barbell Squat', sets: '3 x 8', done: false }
];

let logs = [{ name: 'Push-Ups', sets: '3 x 15', weight: 'Bodyweight' }];
const el = id => document.getElementById(id);
// Login and navigation
function handleLogin() {
    const user = el('login-user').value.trim(), pass = el('login-pass').value.trim();
    if (user.length < 3 || pass.length < 4) {
        el('login-msg').textContent = 'Enter name (min 3 letters) and password (min 4 chars).';
        return;
    }
    el('login-msg').textContent = '';
    el('user-name').textContent = user;
    el('login-screen').classList.add('hidden');
    el('app-screen').classList.remove('hidden');
}

function demoLogin() {
    el('user-name').textContent = 'Hariom';
    el('login-screen').classList.add('hidden');
    el('app-screen').classList.remove('hidden');
}

function logout() {
    el('app-screen').classList.add('hidden');
    el('login-screen').classList.remove('hidden');
}

function switchTab(tabId, btn) {
    for (const id of ['today-tab', 'plan-tab', 'learn-tab']) el(id).classList.add('hidden');
    for (const id of ['nav-today', 'nav-plan', 'nav-learn']) el(id).classList.remove('active');
    el(tabId).classList.remove('hidden');
    btn.classList.add('active');
}

// Dashboard and weekly progress
function updateUI() {
    let todayRows = '', planRows = '', todayPlanned = 0, todayDone = 0, weekDone = 0;
    for (let i = 0; i < plans.length; i++) {
        const item = plans[i];
        if (item.done) weekDone++;
        if (item.day === 'Monday') {
            todayPlanned++;
            if (item.done) todayDone++;
            const badge = item.done ? "<span class='done-tag'>Completed</span>": "<span class='pend-tag'>Pending</span>";
            todayRows += `<tr><td><strong>${item.name}</strong></td><td>${item.sets}</td><td>${badge}</td><td><button class='btn btn-green' onclick='toggleDone(${i})'>${item.done?'Undo':'Mark Done'}</button></td></tr>`;
        }
        planRows += `<tr><td>${item.day}</td><td>${item.name}</td><td>${item.sets}</td><td><button class='btn btn-light btn-sm' onclick='removePlan(${i})'>Remove</button></td></tr>`;
    }
    el('today-tbody').innerHTML = todayRows;
    el('plan-tbody').innerHTML = planRows;
    el('stat-planned').textContent = todayPlanned;
    el('stat-done').textContent = todayDone;
    el('stat-today-pct').textContent = todayPlanned ? Math.round(todayDone / todayPlanned * 100): 0;
    el('stat-week-pct').textContent = plans.length ? Math.round(weekDone / plans.length * 100): 0;
}

// Workout completion and plan management
function toggleDone(index) {
    plans[index].done = !plans[index].done;
    if (plans[index].done) {
        logs.push({ name: plans[index].name, sets: plans[index].sets, weight: 'Standard' });
        renderLogs();
    }
    updateUI();
}

function addCustomPlan() {
    const day = el('plan-day').value, name = el('plan-ex').value.trim(), sets = el('plan-sets').value.trim();
    if (!name || !sets) {
        el('plan-msg').textContent = 'Please enter both exercise name and sets.';
        return;
    }
    el('plan-msg').textContent = '';
    plans.push({ day, name, sets, done: false });
    el('plan-ex').value = '';
    el('plan-sets').value = '';
    updateUI();
}

function removePlan(index) {
    plans.splice(index, 1);
    updateUI();
}

// Rest advice and recommendations
function showRestAdvice() {
    const goal = el('rest-goal').value;
    el('rest-advice').textContent = goal === 'strength' ? 'Rest 2 to 3 minutes between heavy sets.': goal === 'muscle' ? 'Rest 60 to 90 seconds between sets.': 'Rest 30 to 60 seconds between sets.';
}

function getRecommendation() {
    const goal = el('rec-goal').value, level = el('rec-level').value;
    let title, desc;
    el('rec-applied-msg').textContent = '';
    if (goal === 'fatloss') {
        title = 'Recommended: High-Rep Circuit & Full Body';
        desc = 'Focus on 15–20 reps with 30–45 seconds rest + 20 mins brisk walking.';
    } else if (goal === 'strength') {
        title = 'Recommended: Heavy Compound Strength Split';
        desc = 'Focus on Bench Press, Squats, and Rows for 4–6 reps with 2–3 mins rest.';
    } else if (level === 'intermediate') {
        title = 'Recommended: Push / Pull / Legs (PPL) Split';
        desc = 'Train 3–6 days a week: Push (Mon/Thu), Pull (Tue/Fri), Legs (Wed/Sat) for 8–12 reps.';
    } else {
        title = 'Recommended: 3-Day Beginner Push/Pull/Legs';
        desc = 'Train Monday (Push), Wednesday (Pull), and Friday (Legs) for 3 sets of 10–12 reps.';
    }
    el('rec-title').textContent = title;
    el('rec-desc').textContent = desc;
}

function applyRecommendedPlan() {
    const goal = el('rec-goal').value;
    const sets = goal === 'fatloss' ? '3 x 15': goal === 'strength' ? '4 x 5': '3 x 10';
    plans = LIBRARY.map((item, i) => ({ day: ['Monday', 'Wednesday', 'Friday'][Math.floor(i / 2)], name: item.name, sets, done: false }));
    updateUI();
    el('rec-applied-msg').textContent = 'Routine loaded! Check Tab 1 or Tab 2.';
}

// Nutrition calculator
function calculateNutrition() {
    const wt = Number(el('body-weight').value), goal = el('activity-goal').value;
    if (wt <= 0) return;
    el('protein-result').textContent = Math.round(wt * (goal === 'muscle' ? 1.6: 1.2)) + ' g / day';
    el('water-result').textContent = (wt * 0.035).toFixed(1) + ' Liters / day';
}

// Exercise library
function renderLibrary() {
    const filter = el('split-filter').value;
    let cards = '';
    for (let i = 0; i < LIBRARY.length; i++) {
        const item = LIBRARY[i];
        if (filter === 'all' || item.split === filter) cards += `<div class='card lib-item'><p class='label-tag'>${item.split}</p><h4>${item.name}</h4><p class='muted'>Target: ${item.target}</p><button type='button' class='btn btn-light' onclick='quickAdd(${i})'>+ Add to Day</button></div>`;
    }
    el('library-grid').innerHTML = cards;
}

function quickAdd(libIndex) {
    plans.push({ day: el('plan-day').value, name: LIBRARY[libIndex].name, sets: '3 x 10', done: false });
    updateUI();
}

// Workout history
function renderLogs() {
    let rows = '';
    for (let i = 0; i < logs.length; i++) {
        const item = logs[i];
        rows += `<tr><td>${i+1}</td><td>${item.name}</td><td>${item.sets}</td><td>${item.weight}</td></tr>`;
    }
    el('log-tbody').innerHTML = rows;
}

function addManualLog() {
    const name = el('log-ex').value.trim(), sets = el('log-sets').value.trim(), wt = Number(el('log-wt').value);
    if (!name || wt <= 0) {
        el('log-msg').textContent = 'Enter a valid exercise name and weight.';
        return;
    }
    el('log-msg').textContent = '';
    logs.push({ name, sets, weight: wt + ' kg' });
    el('log-ex').value = '';
    renderLogs();
}

updateUI();
renderLibrary();
renderLogs();
