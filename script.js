document.addEventListener('DOMContentLoaded', () => {
    renderWinner();
    renderRankings();
    renderCharts();
    renderMap();
    renderGallery();
    renderPartyPhotos();
});

function renderMap() {
    // Coordinates extracted from the Google Maps URL
    const locations = [
        { name: "El Castillito", lat: 37.7635775, lng: -122.4197095 },
        { name: "Taqueria Cancun", lat: 37.7604861, lng: -122.4194111 },
        { name: "Señor Sisig", lat: 37.757149, lng: -122.4213259 },
        { name: "El Metate", lat: 37.7557707, lng: -122.4096395 },
        { name: "La Palma", lat: 37.7528716, lng: -122.4099537 },
        { name: "Taqueria Guadalajara", lat: 37.7525438, lng: -122.4150422 },
        { name: "El Farolito", lat: 37.7528425, lng: -122.4111581 },
        { name: "La Taqueria", lat: 37.7508785, lng: -122.4181837 }
    ];

    // Initialize map centered on the Mission
    const map = L.map('map').setView([37.757, -122.415], 15);

    // Add OpenStreetMap tiles (Black and White style for editorial look)
    L.tileLayer('https://tiles.stadiamaps.com/tiles/stamen_toner_lite/{z}/{x}/{y}{r}.png', {
        maxZoom: 20,
        attribution: '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Fallback to standard OSM if Stamen doesn't load (Stamen recently moved to Stadia, might need API key or use standard OSM)
    // Let's use standard OSM for reliability if we don't have a key, but try to desaturate via CSS if needed.
    // Actually, let's use standard OSM but maybe a cleaner one like CartoDB Positron
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Add markers
    locations.forEach(loc => {
        L.marker([loc.lat, loc.lng])
            .addTo(map)
            .bindPopup(`<b>${loc.name}</b>`);
    });
}

function renderWinner() {
    // Find winner (LOWEST overall score is best, since it's a ranking)
    const winner = BURRITO_DATA.reduce((prev, current) =>
        (prev.averages.overall < current.averages.overall) ? prev : current
    );

    const container = document.getElementById('winner-card');
    container.innerHTML = `
        <h3>🏆 ${winner.name}</h3>
        <div class="winner-score">${winner.averages.overall.toFixed(2)}</div>
        <p>Average Ranking (Lower is Better)</p>
        <div class="winner-details">
            <div>
                <strong>Carne Asada</strong><br>
                #${winner.averages.carneAsada.toFixed(2)}
            </div>
            <div>
                <strong>Chorizo</strong><br>
                #${winner.averages.chorizo.toFixed(2)}
            </div>
            <div>
                <strong>Pastor</strong><br>
                #${winner.averages.pastor.toFixed(2)}
            </div>
        </div>
    `;
}

function renderRankings() {
    const tbody = document.querySelector('#rankings-table tbody');

    // Sort by overall score ASCENDING (Lower is better)
    const sortedData = [...BURRITO_DATA].sort((a, b) => a.averages.overall - b.averages.overall);

    tbody.innerHTML = sortedData.map((burrito, index) => `
        <tr class="${index === 0 ? 'rank-1' : ''}">
            <td>#${index + 1}</td>
            <td>${burrito.name}</td>
            <td><strong>${burrito.averages.overall.toFixed(2)}</strong></td>
            <td>${burrito.averages.carneAsada.toFixed(2)}</td>
            <td>${burrito.averages.chorizo.toFixed(2)}</td>
            <td>${burrito.averages.pastor.toFixed(2)}</td>
        </tr>
    `).join('');
}

function renderCharts() {
    // 1. Category Breakdown Chart
    const ctxCategory = document.getElementById('categoryChart').getContext('2d');
    const labels = BURRITO_DATA.map(b => b.name);

    new Chart(ctxCategory, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Carne Asada',
                    data: BURRITO_DATA.map(b => b.averages.carneAsada),
                    backgroundColor: '#000000',
                    hoverBackgroundColor: '#d84315' // Burnt Orange on hover
                },
                {
                    label: 'Chorizo',
                    data: BURRITO_DATA.map(b => b.averages.chorizo),
                    backgroundColor: '#666666',
                    hoverBackgroundColor: '#ffab91'
                },
                {
                    label: 'Pastor',
                    data: BURRITO_DATA.map(b => b.averages.pastor),
                    backgroundColor: '#999999',
                    hoverBackgroundColor: '#ffcc80'
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 9, // Max ranking is 8/9
                    reverse: true, // Invert Y axis so #1 is at top
                    title: {
                        display: true,
                        text: 'Ranking (Lower is Better)'
                    }
                }
            }
        }
    });
}

function renderGallery() {
    const gallery = document.getElementById('gallery-grid');
    const images = [
        'IMG_4765.jpg', 'IMG_4766.jpg', 'IMG_4767.jpg', 'IMG_4768.jpg',
        'IMG_4769.jpg', 'IMG_4770.jpg', 'IMG_4771.jpg', 'IMG_4772.jpg',
        'IMG_4774.jpg', 'IMG_4775.jpg', 'IMG_4776.jpg', 'IMG_4777.jpg',
        'IMG_4778.jpg', 'IMG_4779.jpg'
    ];

    gallery.innerHTML = images.map(img => `
        <div class="gallery-item">
            <img src="media/${img}" alt="Score Sheet" loading="lazy">
        </div>
    `).join('');
}

function renderPartyPhotos() {
    const gallery = document.getElementById('party-grid');
    const images = [
        'IMG_5838.jpg', 'IMG_5839.jpg', 'IMG_9634.jpg',
        'PXL_20251116_023931336.jpg', 'PXL_20251116_031811099.jpg', 'PXL_20251116_032005562.jpg'
    ];

    gallery.innerHTML = images.map(img => `
        <div class="gallery-item">
            <img src="party_photos/${img}" alt="Party Photo" loading="lazy">
        </div>
    `).join('');
}
