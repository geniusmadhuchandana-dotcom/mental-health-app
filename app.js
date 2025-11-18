// Lightweight homepage interactions (expanding later)
document.addEventListener('DOMContentLoaded', ()=>{
  // placeholder for future interactions
  console.log('Mental Health Games loaded');
});

// Expose a small util used by games if loaded on same origin
window.MHApp = {
  formatTime: (s)=>{
    const min = Math.floor(s/60);
    const sec = s%60;
    return `${min}:${sec.toString().padStart(2,'0')}`;
  }
};

// localStorage helpers used by pages (small API)
window.MHStorage = {
  get(key, fallback){
    try{ const v = localStorage.getItem(key); return v? JSON.parse(v): fallback; }catch(e){ return fallback; }
  },
  set(key, val){
    try{ localStorage.setItem(key, JSON.stringify(val)); return true; }catch(e){ return false; }
  }
};

// Accessibility: add focus outline for keyboard users and enable Enter key for .btn elements
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter'){
    const active = document.activeElement;
    if(active && active.classList && active.classList.contains('btn')){
      active.click();
    }
  }
});

// small helper to normalize storage keys used in this project
window.MHKeys = {
  journal: 'mh_journal_v1',
  mood: 'mh_mood_v1',
  HUMOR_FAVORITES: 'mh_humor_favorites_v1',
  SLEEP_TRACKER: 'mh_sleep_tracker_v1',
  NUTRITION_MEALS: 'mh_nutrition_meals_v1',
  NUTRITION_WATER: 'mh_nutrition_water_v1',
  NUTRITION_CALORIES: 'mh_nutrition_calories_v1',
  FEELOPOLY_STATS: 'mh_feelopoly_stats_v1',
  BINGO_PROGRESS: 'mh_bingo_progress_v1',
  CARDS_BEST_TIMES: 'mh_cards_best_times_v1',
  CARDS_STATS: 'mh_cards_stats_v1'
};
