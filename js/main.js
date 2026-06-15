// ============================
// RESQNET 2.0 — MAIN JS
// ============================

// --- 1. Register Service Worker (offline magic) ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(() => console.log('✅ Service Worker registered'))
      .catch(err => console.log('❌ SW Error:', err));
  });
}

// --- 2. Hamburger menu toggle ---
function toggleMenu() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('open');
}

// --- 3. Close alert banner ---
function closeAlert() {
  document.getElementById('alertBanner').style.display = 'none';
}

// --- 4. Live weather alert via OpenWeatherMap ---
async function loadWeatherAlert() {
  const alertText = document.getElementById('alertText');
  if (!alertText) return;

  // Using Delhi coords as default — we'll make this GPS-based later
  const lat = 28.6139;
  const lon = 77.2090;
  const API_KEY = 'YOUR_API_KEY_HERE'; // We'll set this up tomorrow

  // For now show a demo alert
  const alerts = [
    "⚠️ Flood Watch: Heavy rainfall expected in Kerala coast — stay alert",
    "🚨 Active Alert: Assam valley flood level rising — evacuate low areas",
    "⚠️ Cyclone Watch: Bay of Bengal system forming — coastal areas on alert"
  ];

  // Rotate alerts every 5 seconds
  let i = 0;
  alertText.textContent = alerts[i];
  setInterval(() => {
    i = (i + 1) % alerts.length;
    alertText.textContent = alerts[i];
  }, 5000);
}

// --- 5. Offline / Online detection ---
function updateOnlineStatus() {
  const badge = document.querySelector('.hero-badge');
  if (!badge) return;

  if (navigator.onLine) {
    badge.textContent = '🟢 System Active — Online';
    badge.style.background = 'rgba(39,174,96,0.2)';
  } else {
    badge.textContent = '🔴 Offline Mode — Cached data active';
    badge.style.background = 'rgba(192,57,43,0.3)';
  }
}

window.addEventListener('online',  updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);

// --- 6. Run on page load ---
document.addEventListener('DOMContentLoaded', () => {
  loadWeatherAlert();
  updateOnlineStatus();
});