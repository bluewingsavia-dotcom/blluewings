
// Booking Form Functionality
document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.querySelector('#booking form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const date = bookingForm.querySelector('#date').value;
      const time = bookingForm.querySelector('#time').value;
      const duration = bookingForm.querySelector('#duration').value;
      
      if (!date || !time) {
        alert('Please select a date and time');
        return;
      }

      // Calculate price (example: $180/hour)
      const rate = 180;
      const price = rate * duration;
      
      // Show confirmation
      bookingForm.innerHTML = `
        <div class="text-center p-8">
          <i class="fas fa-check-circle text-green-500 text-5xl mb-4"></i>
          <h3 class="text-2xl font-bold mb-2">Booking Request Received</h3>
          <p class="mb-4">We'll confirm your reservation shortly.</p>
          <div class="bg-blue-50 p-4 rounded-lg mb-4">
            <div class="font-bold">Estimated Total: $${price}</div>
            <div>${date} at ${time} for ${duration} hours</div>
          </div>
          <button 
            onclick="window.location.href='#booking'" 
            class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition"
          >
            New Booking
          </button>
        </div>
      `;
      
      // In a real app, you would send this to your backend
      // await fetch('/api/bookings', {
      //   method: 'POST',
      //   body: JSON.stringify({ date, time, duration }),
      //   headers: { 'Content-Type': 'application/json' }
      // });
    });
  }
  
  // Set minimum date to today
  const dateInput = document.querySelector('#date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
});


// Enhanced Apple-style animations and interactions
document.addEventListener('DOMContentLoaded', () => {
  // Parallax hero effect
  const heroSection = document.querySelector('.hero-section');
  const heroVideo = document.querySelector('.hero-video');
  
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    if (scrollPosition > 50) {
      heroSection.classList.add('scrolled');
    } else {
      heroSection.classList.remove('scrolled');
    }
    
    if (heroVideo) {
      heroVideo.style.transform = `scale(${1.1 - scrollPosition * 0.0005})`;
    }
  });

  // Initialize aircraft cards
  document.querySelectorAll('aircraft-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.shadowRoot.querySelector('.card').style.transform = 'translateY(-10px)';
    });
    card.addEventListener('mouseleave', () => {
      card.shadowRoot.querySelector('.card').style.transform = 'translateY(0)';
    });
  });

  // Initialize scroll animations
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-section');
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.75) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  };
  
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll();
});
document.addEventListener('DOMContentLoaded', function() {
  // Intersection Observer for smooth section reveals
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        if (entry.target.dataset.delay) {
          entry.target.style.animationDelay = entry.target.dataset.delay;
        }
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-section').forEach(section => {
    observer.observe(section);
  });

  // Parallax Hero Effect
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      heroVideo.style.transform = `translateY(${scrollY * 0.5}px)`;
    });
  }
/* Flight Tracker Configuration
   To change center coordinates: Update the viewCenter array below
   To adjust refresh rate: Change the refreshInterval (ms) below */
const viewCenter = [34.2836, -80.5683];
const refreshInterval = 10000; // 10 seconds
const icao24 = 'a3a837'; // N33483 ICAO code
let flightPath = null;
let currentMarker = null;
let lastUpdateTime = null;
let retryCount = 0;
const maxRetries = 3;

// Initialize Leaflet map
const map = L.map('flight-map', {
  preferCanvas: true,
  zoomControl: false
}).setView(viewCenter, 9);

// Base map layers
const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors',
  maxZoom: 19
});

const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  attribution: '© Esri',
  maxZoom: 19
});

const vfrLayer = L.tileLayer('https://tiles.vfrmap.com/{z}/{x}/{y}.png', {
  attribution: 'VFRMAP.com',
  maxZoom: 19
});

// Add default layer and controls
satelliteLayer.addTo(map);
L.control.layers({
  'Standard': osmLayer,
  'Satellite': satelliteLayer,
  'VFR Sectional': vfrLayer
}, null, {position: 'bottomright'}).addTo(map);

// Status indicators
function updateStatus(status, isError = false) {
  const statusEl = document.getElementById('tracker-status');
  statusEl.textContent = status;
  statusEl.className = isError ? 'text-red-500' : 'text-green-500';
}

async function updateFlightData() {
  try {
    updateStatus('Connecting...');
    const response = await fetch(`https://opensky-network.org/api/states/all?icao24=${icao24}`);
    
    if (!response.ok) throw new Error('Network error');
    
    const data = await response.json();
    const now = new Date();
    lastUpdateTime = now;
    document.getElementById('last-update').textContent = now.toLocaleTimeString();
    
    if (data.states && data.states.length > 0) {
      const [icao24, callsign, origin, time, lastContact, lon, lat, alt, onGround, 
             velocity, heading] = data.states[0];
      
      // Update dashboard
      document.getElementById('altitude').textContent = alt ? `${Math.round(alt * 3.28084)} ft` : '-- ft';
      document.getElementById('speed').textContent = velocity ? `${Math.round(velocity * 1.94384)} kts` : '-- kts';
      document.getElementById('heading').textContent = heading ? `${Math.round(heading)}°` : '-- °';
      
      // Update map marker
      const position = [lat, lon];
      if (!currentMarker) {
        currentMarker = L.marker(position, {
          icon: L.divIcon({
            className: 'flight-marker',
            html: '<div class="plane-icon" style="transform: rotate(' + heading + 'deg)"></div>',
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          })
        }).addTo(map);
      } else {
        currentMarker.setLatLng(position);
      }
      
      if (!flightPath) {
        flightPath = L.polyline([position], {color: '#3b82f6', weight: 3}).addTo(map);
      } else {
        flightPath.addLatLng(position);
      }
      
      updateStatus(onGround ? 'On Ground' : 'Live');
      retryCount = 0; // Reset retry counter on success
    } else {
      updateStatus('No signal / on ground');
    }
  } catch (error) {
    console.error('Tracker error:', error);
    retryCount++;
    
    if (retryCount >= maxRetries) {
      updateStatus('Connection failed', true);
      document.getElementById('tracker-retry').classList.remove('hidden');
    } else {
      updateStatus(`Retrying in ${retryCount * 10}s...`, true);
    }
    
    // Progressive backoff
    setTimeout(updateFlightData, retryCount * 10000);
    return;
  }
  
  // Schedule next update
  setTimeout(updateFlightData, refreshInterval);
}

// Initialize tracker
updateFlightData();

// Location Map
const locationMap = L.map('location-map').setView([34.2835928, -80.5648553], 16);
satelliteLayer.addTo(locationMap);

L.marker([34.2835928, -80.5648553], {
  icon: L.divIcon({
    className: 'pilot-lounge-marker',
    html: '<div class="flex items-center"><i class="fas fa-plane-departure mr-2"></i>Pilot Lounge</div>',
    iconSize: [120, 30]
  })
}).addTo(locationMap).bindPopup('BlueWings Aviation<br>Pilot Lounge');
// Initialize components
  initFlightTracker();
// Video Lightbox
  const tourThumbnails = document.querySelectorAll('.tour-thumbnail');
  tourThumbnails.forEach(thumb => {
    thumb.addEventListener('click', (e) => {
      e.preventDefault();
      const videoSrc = thumb.dataset.video;
      const lightbox = document.createElement('div');
      lightbox.className = 'video-lightbox';
      lightbox.innerHTML = `
        <div class="lightbox-content">
          <video controls autoplay>
            <source src="${videoSrc}" type="video/mp4">
          </video>
          <button class="close-lightbox">&times;</button>
        </div>
      `;
      document.body.appendChild(lightbox);
      document.body.style.overflow = 'hidden';

      lightbox.querySelector('.close-lightbox').addEventListener('click', () => {
        lightbox.remove();
        document.body.style.overflow = '';
      });
    });
  });
// Run on load and scroll
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Sticky navbar
    const navbar = document.querySelector('custom-navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.classList.add('bg-white', 'shadow-md');
            navbar.classList.remove('bg-transparent');
            
            if (scrollTop > lastScrollTop) {
                // Scrolling down
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                navbar.style.transform = 'translateY(0)';
            }
        } else {
            navbar.classList.add('bg-transparent');
            navbar.classList.remove('bg-white', 'shadow-md');
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
    
    // Form validation for booking
    const bookingForm = document.querySelector('#booking form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const location = document.getElementById('location').value;
            const aircraft = document.getElementById('aircraft').value;
            const date = document.getElementById('date').value;
            
            if (!location || !aircraft || !date) {
                alert('Please fill in all required fields');
                return;
            }
            
            // Simulate form submission
            this.innerHTML = `
                <div

// ---- Tabs behavior for Aircraft Details ----
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
  if (tabs.length && panels.length) {
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.setAttribute('aria-selected', 'false'));
        panels.forEach(p => p.classList.remove('active'));
        tab.setAttribute('aria-selected', 'true');
        const panel = document.getElementById(tab.getAttribute('aria-controls'));
        if (panel) panel.classList.add('active');
      });
    });
  }
});

// ---- Safe Google Maps init (fallback if missing) ----
window.initMap = window.initMap || function() {
  // If page has a dedicated <div id="gmap">, render map there; otherwise do nothing.
  const mapEl = document.getElementById('gmap');
  if (!mapEl || !(window.google && google.maps)) return;
  const cdn = { lat: 34.2835928, lng: -80.5648553 };
  const map = new google.maps.Map(mapEl, { center: cdn, zoom: 18, mapTypeId: 'satellite' });
  new google.maps.Marker({ position: cdn, map, title: 'Woodward Field (KCDN)' });
};
// Initialize location map
function initLocationMap() {
  const el = document.getElementById('location-map');
  if (!el) return;

  const center = [34.2835928, -80.5648553]; // Woodward Field coordinates
  const map = L.map(el).setView(center, 16);

  // Add base layers
  const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles © Esri'
  });

  // Add marker
  const marker = L.marker(center).addTo(map);
  marker.bindPopup(`
    <strong>BlueWings Aviation</strong><br>
    Woodward Field (KCDN)<br>
    2203 Airline Dr, Camden, SC 29020
  `).openPopup();

  // Add layer control
  L.control.layers({
    'Map': osm,
    'Satellite': satellite
  }).addTo(map);
}
// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initLocationMap();
  
  // Initialize deals promo component
  if (document.querySelector('deals-promo')) {
    import('./components/deals-promo.js');
  }
});
