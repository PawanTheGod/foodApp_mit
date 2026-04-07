/**
 * NUTRIGUIDE AI — CORE ENGINE
 * BIO-DIGITAL ALCHEMIST v2.0
 */

// ─── STATE MANAGEMENT ──────────────────────────────────────────

const state = {
    currentView: 'analyze',
    history: JSON.parse(localStorage.getItem('nutriHistory')) || [],
    profile: JSON.parse(localStorage.getItem('nutriProfile')) || {
        name: 'Felix',
        age: 28,
        goal: 'Fat Loss',
        metabolism: 'Fast'
    }
};

const saveState = () => {
    localStorage.setItem('nutriHistory', JSON.stringify(state.history));
    localStorage.setItem('nutriProfile', JSON.stringify(state.profile));
};

// ─── VIEW CONTROLLER ──────────────────────────────────────────

const switchView = (viewId) => {
    // 1. Hide all views
    document.querySelectorAll('.view-content').forEach(view => {
        view.classList.remove('active');
    });

    // 2. Clear nav active states
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // 3. Show target view
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
        targetView.classList.add('active');
        state.currentView = viewId;
        
        // Update Title
        const titles = {
            'landing': 'Precision Intelligence',
            'dashboard': 'Performance Archive',
            'analyze': 'AI Analysis Hub',
            'alternatives': 'Metabolic Swaps',
            'profile': 'Genetic Profile'
        };
        document.getElementById('viewTitle').innerText = titles[viewId] || 'NutriGuide';

        // Set Nav Active
        const navBtn = document.querySelector(`[data-view="${viewId}"]`);
        if (navBtn) navBtn.classList.add('active');

        // Trigger View-Specific Updates
        if (viewId === 'dashboard') updateDashboard();
    }
};

// ─── DASHBOARD LOGIC ──────────────────────────────────────────

const updateDashboard = () => {
    const totalScans = state.history.length;
    const avgScore = totalScans > 0 
        ? Math.round(state.history.reduce((acc, curr) => acc + curr.score, 0) / totalScans)
        : 0;

    document.getElementById('totalScanCount').innerText = totalScans;
    document.getElementById('avgHealthScore').innerText = avgScore;
    
    // Global Header Update
    document.getElementById('globalHealthScore').innerText = `${avgScore} — ${avgScore > 80 ? 'Peak' : (avgScore > 60 ? 'Optimal' : 'Caution')}`;

    // Recent Activity List
    const activityList = document.getElementById('recentActivityList');
    activityList.innerHTML = state.history.length === 0 
        ? '<div class="text-on-surface-variant font-medium py-4">No recent scans detected. Initiate bio-scan.</div>'
        : state.history.slice(-5).reverse().map(item => `
            <div class="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/20 transition-all">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <span class="material-symbols-outlined">restaurant</span>
                    </div>
                    <div>
                        <div class="font-black text-white capitalize">${item.name}</div>
                        <div class="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">${item.status}</div>
                    </div>
                </div>
                <div class="text-right">
                    <div class="text-xl font-black ${item.score > 70 ? 'text-primary' : 'text-orange-400'}">${item.score}</div>
                    <div class="text-[8px] font-black text-on-surface-variant uppercase">Index</div>
                </div>
            </div>
        `).join('');
};

// ─── FOOD ANALYSIS ENGINE ─────────────────────────────────────

const foodForm = document.getElementById('foodForm');
const foodInput = document.getElementById('foodInput');
const resultSection = document.getElementById('resultSection');

const setProgressScore = (score) => {
    const circle = document.getElementById('progressCircle');
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (score / 100) * circumference;
    
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = offset;
    
    // Color Swap based on score
    if(score < 40) circle.style.stroke = "#f87171"; // Red
    else if(score < 70) circle.style.stroke = "#facc15"; // Yellow
    else circle.style.stroke = "#22C55E"; // Green
};

foodForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = foodInput.value.trim();
    if (!query) return;

    // UI Loading State
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-label').classList.add('hidden');
    submitBtn.querySelector('.spinner').classList.remove('hidden');
    
    try {
        const res = await fetch(`/analyze?food=${encodeURIComponent(query)}`);
        const result = await res.json();
        const data = result.data || result; // Handle both structures

        // 1. Reveal Section
        resultSection.classList.remove('result-hidden');
        resultSection.scrollIntoView({ behavior: 'smooth' });

        // 2. Populate Identity
        document.getElementById('foodNameDisplay').innerText = data.name;
        document.getElementById('tipTextDisplay').innerText = data.tip;
        document.getElementById('categoryLabel').innerText = data.status;
        document.getElementById('scoreValue').innerText = data.score;
        document.getElementById('scoreLabelDisplay').innerText = data.score > 70 ? 'Optimal' : (data.score > 40 ? 'Moderate' : 'Caution');
        
        // 3. Update Progress Ring
        setProgressScore(data.score);
        document.getElementById('resultBgGlow').style.backgroundColor = data.color;

        // 4. Detailed Stats
        document.getElementById('statCalories').innerText = data.energy;
        document.getElementById('statProtein').innerText = data.protein;
        document.getElementById('statFats').innerText = data.fats;
        document.getElementById('statCarbs').innerText = data.carbs;

        // 5. Alternatives Gallery
        const altGrid = document.getElementById('alternativesGrid');
        altGrid.innerHTML = data.alternatives && data.alternatives.length > 0 
            ? data.alternatives.map(alt => `
                <div class="p-5 rounded-2xl bg-white/5 border border-white/5 flex flex-col justify-between hover:bg-white/[0.08] transition-all">
                    <div>
                        <div class="flex justify-between items-start mb-2">
                            <span class="text-[10px] font-black text-primary uppercase tracking-[0.2em]">${alt.benefit}</span>
                            <span class="text-[10px] font-bold text-on-surface-variant">${alt.kcal} kcal</span>
                        </div>
                        <h4 class="text-white font-black text-lg">${alt.name}</h4>
                    </div>
                </div>
            `).join('')
            : '<div class="col-span-2 text-center text-on-surface-variant py-4 italic">No superior metabolic swaps found in archive.</div>';

        // 6. Save to History
        state.history.push({
            name: data.name,
            score: data.score,
            status: data.status,
            id: Date.now()
        });
        saveState();

    } catch (err) {
        console.error("Bio-Scan Failed:", err);
    } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-label').classList.remove('hidden');
        submitBtn.querySelector('.spinner').classList.add('hidden');
    }
});

// ─── INITIALIZATION ──────────────────────────────────────────

// Quick Pick buttons
document.querySelectorAll('.quick-pick').forEach(btn => {
    btn.addEventListener('click', () => {
        foodInput.value = btn.dataset.food;
        foodForm.dispatchEvent(new Event('submit'));
    });
});

// Boot View
window.addEventListener('DOMContentLoaded', () => {
    switchView('analyze');
    updateDashboard(); // Initial total count
});
