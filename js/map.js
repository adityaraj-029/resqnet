// ============================
// RESQNET 2.0 — MAP.JS
// ============================

// --- Shelter data (real Indian locations) ---
const locations = [
  {
    id: 1,
    name: "Indira Gandhi Indoor Stadium",
    type: "shelter",
    lat: 28.6280, lng: 77.2410,
    capacity: 5000, occupied: 3200,
    address: "Indraprastha Estate, New Delhi",
    contact: "011-23378301",
    status: "Open"
  },
  {
    id: 2,
    name: "Talkatora Indoor Stadium",
    type: "shelter",
    lat: 28.6360, lng: 77.1990,
    capacity: 3000, occupied: 1800,
    address: "Talkatora Road, New Delhi",
    contact: "011-23362102",
    status: "Open"
  },
  {
    id: 3,
    name: "Army Relief Camp — Vasant Kunj",
    type: "relief",
    lat: 28.5220, lng: 77.1580,
    capacity: 2000, occupied: 900,
    address: "Vasant Kunj, New Delhi",
    contact: "011-26134444",
    status: "Open"
  },
  {
    id: 4,
    name: "AIIMS Trauma Centre",
    type: "hospital",
    lat: 28.5672, lng: 77.2100,
    capacity: 800, occupied: 600,
    address: "Ansari Nagar, New Delhi",
    contact: "011-26588500",
    status: "Operational"
  },
  {
    id: 5,
    name: "Safdarjung Hospital",
    type: "hospital",
    lat: 28.5679, lng: 77.2075,
    capacity: 1500, occupied: 1100,
    address: "Safdarjung, New Delhi",
    contact: "011-26730000",
    status: "Operational"
  },
  {
    id: 6,
    name: "Yamuna Floodplain — Danger Zone",
    type: "flood",
    lat: 28.6560, lng: 77.2790,
    capacity: 0, occupied: 0,
    address: "Yamuna River Bank, Delhi",
    contact: "Evacuate immediately",
    status: "DANGER"
  },
  {
    id: 7,
    name: "Dwarka Community Relief Camp",
    type: "relief",
    lat: 28.5921, lng: 77.0460,
    capacity: 1500, occupied: 750,
    address: "Sector 10, Dwarka, New Delhi",
    contact: "011-25084444",
    status: "Open"
  },
  {
    id: 8,
    name: "Rohini Disaster Shelter",
    type: "shelter",
    lat: 28.7358, lng: 77.1068,
    capacity: 2500, occupied: 1200,
    address: "Sector 7, Rohini, New Delhi",
    contact: "011-27050101",
    status: "Open"
  },
  {
    id: 9,
    name: "East Delhi Flood Zone",
    type: "flood",
    lat: 28.6420, lng: 77.3120,
    capacity: 0, occupied: 0,
    address: "Mayur Vihar, East Delhi",
    contact: "Avoid area",
    status: "DANGER"
  },
  {
    id: 10,
    name: "GTB Hospital Emergency",
    type: "hospital",
    lat: 28.6789, lng: 77.2912,
    capacity: 1200, occupied: 980,
    address: "Dilshad Garden, Delhi",
    contact: "011-22582241",
    status: "Operational"
  },
  {
    id: 11,
    name: "Noida Relief Distribution Centre",
    type: "relief",
    lat: 28.5355, lng: 77.3910,
    capacity: 3000, occupied: 1400,
    address: "Sector 62, Noida, UP",
    contact: "0120-2402000",
    status: "Open"
  },
  {
    id: 12,
    name: "Gurgaon Emergency Shelter",
    type: "shelter",
    lat: 28.4595, lng: 77.0266,
    capacity: 4000, occupied: 2100,
    address: "DLF Phase 2, Gurgaon",
    contact: "0124-4141414",
    status: "Open"
  }
];

// --- Marker colors per type ---
const markerColors = {
  shelter:  '#27ae60',
  relief:   '#2e75b6',
  hospital: '#c0392b',
  flood:    '#e67e22'
};

const markerEmojis = {
  shelter:  '🏠',
  relief:   '📦',
  hospital: '🏥',
  flood:    '🌊'
};

// --- Create custom circle marker ---
function createMarker(location) {
  const color = markerColors[location.type];
  const emoji = markerEmojis[location.type];

  const icon = L.divIcon({
    className: '',
    html: `
      <div style="
        background:${color};
        width:36px; height:36px;
        border-radius:50%;
        display:flex; align-items:center; justify-content:center;
        font-size:16px;
        border:3px solid white;
        box-shadow:0 2px 8px rgba(0,0,0,0.3);
        cursor:pointer;
      ">${emoji}</div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20]
  });

  return L.marker([location.lat, location.lng], { icon });
}

// --- Build popup content ---
function buildPopup(loc) {
  const tagClass = `tag-${loc.type}`;
  const typeLabel = {
    shelter: '🏠 Emergency Shelter',
    relief:  '📦 Relief Camp',
    hospital:'🏥 Hospital',
    flood:   '🌊 Flood Zone'
  }[loc.type];

  const capacityBar = loc.capacity > 0
    ? `
      <div style="margin:8px 0;">
        <div style="font-size:12px;color:#888;margin-bottom:4px;">
          Capacity: ${loc.occupied.toLocaleString()} / ${loc.capacity.toLocaleString()}
        </div>
        <div style="background:#eee;border-radius:4px;height:6px;">
          <div style="
            width:${Math.round(loc.occupied/loc.capacity*100)}%;
            background:${loc.occupied/loc.capacity > 0.8 ? '#c0392b' : '#27ae60'};
            height:6px; border-radius:4px;
          "></div>
        </div>
      </div>
    `
    : '';

  const statusColor = loc.status === 'DANGER' ? '#c0392b'
                    : loc.status === 'Open'    ? '#27ae60'
                    : '#2e75b6';

  return `
    <div class="popup-title">${loc.name}</div>
    <span class="popup-tag ${tagClass}">${typeLabel}</span>
    <div class="popup-info">
      <div>📍 ${loc.address}</div>
      <div>📞 ${loc.contact}</div>
      <div style="color:${statusColor};font-weight:600;margin-top:4px;">
        ● ${loc.status}
      </div>
      ${capacityBar}
    </div>
    <a href="sos.html" class="popup-btn">🆘 Send SOS from here</a>
  `;
}

// --- Init map ---
const map = L.map('map').setView([28.6139, 77.2090], 11);

// OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors',
  maxZoom: 19
}).addTo(map);

// --- Add all markers ---
let allMarkers = [];

locations.forEach(loc => {
  const marker = createMarker(loc);
  marker.bindPopup(buildPopup(loc), { maxWidth: 280 });
  marker.addTo(map);
  marker._locationType = loc.type;
  allMarkers.push(marker);
});

// --- Filter function ---
function filterMarkers(type, btn) {
  // Update button styles
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Show/hide markers
  allMarkers.forEach(marker => {
    if (type === 'all' || marker._locationType === type) {
      marker.addTo(map);
    } else {
      map.removeLayer(marker);
    }
  });

  // Update count
  const visible = type === 'all'
    ? allMarkers.length
    : allMarkers.filter(m => m._locationType === type).length;
  document.getElementById('shelterCount').textContent = visible;
}

// --- Try get user location ---
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;

    // Blue dot for user
    const userIcon = L.divIcon({
      className: '',
      html: `
        <div style="
          background:#2e75b6;
          width:16px; height:16px;
          border-radius:50%;
          border:3px solid white;
          box-shadow:0 0 0 4px rgba(46,117,182,0.3);
        "></div>
      `,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    L.marker([latitude, longitude], { icon: userIcon })
      .addTo(map)
      .bindPopup('<b>📍 You are here</b>')
      .openPopup();

    // Pan to user
    map.setView([latitude, longitude], 12);
  }, () => {
    // If denied, stay on Delhi
    console.log('Location access denied — showing Delhi');
  });
}

// --- Update last updated time ---
document.getElementById('lastUpdate').textContent = new Date().toLocaleTimeString();

// --- Close alert ---
function closeAlert() {
  document.getElementById('alertBanner').style.display = 'none';
}

// --- Hamburger ---
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}