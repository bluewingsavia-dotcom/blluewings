class ScMap extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="sc-map-container">
        <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
          <!-- South Carolina counties -->
          <path id="kershaw" class="county" data-county="Kershaw" data-airport="KCDN" d="M200,300L220,310L230,290L210,280Z" fill="#f3f4f6" stroke="#fff" stroke-width="1"/>
          <!-- More county paths would be added here -->
          <circle cx="220" cy="300" r="8" fill="#3b82f6" class="airport-dot" data-airport="KCDN"/>
        </svg>
        <div class="sc-map-tooltip"></div>
      </div>
      <script type="application/json" id="sc-map-data">
        {
          "counties": [
            {
              "id": "kershaw",
              "name": "Kershaw",
              "airport": "KCDN",
              "airportName": "Woodward Field",
              "aircraft": ["Piper Cherokee"],
              "address": "100 Aviation Way, Camden, SC 29020"
            }
          ]
        }
      </script>
    `;

    // Initialize interactivity
    this.initMap();
  }

  initMap() {
    const tooltip = this.querySelector('.sc-map-tooltip');
    const counties = JSON.parse(document.getElementById('sc-map-data').textContent).counties;

    document.querySelectorAll('.county').forEach(county => {
      county.addEventListener('mouseenter', (e) => {
        county.setAttribute('fill', '#93c5fd');
        const countyData = counties.find(c => c.id === county.id);
        if (countyData) {
          tooltip.innerHTML = `
            <div class="p-2 bg-white rounded shadow-md">
              <h4 class="font-bold">${countyData.name} County</h4>
              <p>Nearest: ${countyData.airportName} (${countyData.airport})</p>
            </div>
          `;
          tooltip.style.display = 'block';
          tooltip.style.left = `${e.pageX + 10}px`;
          tooltip.style.top = `${e.pageY + 10}px`;
        }
      });

      county.addEventListener('mouseleave', () => {
        county.setAttribute('fill', '#f3f4f6');
        tooltip.style.display = 'none';
      });

      county.addEventListener('click', () => {
        const countyData = counties.find(c => c.id === county.id);
        if (countyData) {
          // Show detailed info panel
          this.showAirportInfo(countyData);
        }
      });
    });
  }

  showAirportInfo(data) {
    const infoPanel = document.createElement('div');
    infoPanel.className = 'sc-map-info-panel';
    infoPanel.innerHTML = `
      <div class="p-6 bg-white rounded-lg shadow-xl">
        <h3 class="text-2xl font-bold mb-2">${data.airportName} (${data.airport})</h3>
        <p class="text-gray-600 mb-4">${data.address}</p>
        <p class="text-gray-600 mb-4">Available Aircraft: ${data.aircraft.join(', ')}</p>
        <div class="flex flex-wrap gap-3">
          <a href="#booking" class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-full inline-flex items-center text-sm transition duration-300">
            <i data-feather="calendar" class="w-4 h-4 mr-2"></i> Book Here
          </a>
          <a href="https://maps.google.com?q=${