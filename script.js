// Hotel Data
const hotels = [
    {
        id: 1,
        name: "Motel 6 Albuquerque, NM",
        address: "6015 Illiff Rd NW Albuquerque, NM 87121-0906",
        fullAddress: "6015 Illiff Road Northwest, Albuquerque, New Mexico 87121-0906, United States",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        lat: 35.0844,
        lng: -106.6504,
        amenities: ["Free WiFi", "Parking", "Pet Friendly", "24/7 Front Desk", "Swimming Pool"],
        phone: "(505) 831-8888",
        rating: 3.2,
        price: "$65/night"
    },
    {
        id: 2,
        name: "Hampton Inn Farmington, MO",
        address: "850 Valley Creek Dr Farmington, MO 63640",
        fullAddress: "850 Valley Creek Drive, Farmington, Missouri 63640, United States",
        image: "https://images.unsplash.com/photo-1568495248636-6432b97bd949?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        lat: 37.7809,
        lng: -90.4218,
        amenities: ["Free Breakfast", "Free WiFi", "Parking", "Fitness Center", "Business Center"],
        phone: "(573) 756-2000",
        rating: 4.1,
        price: "$120/night"
    },
    {
        id: 3,
        name: "Holiday Inn Express & Suites Beeville, TX",
        address: "2199 Highway 99 E Beeville, TX 78102-8586",
        fullAddress: "2199 Highway 99 East, Beeville, Texas 78102-8586, United States",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        lat: 28.4024,
        lng: -97.7486,
        amenities: ["Free Breakfast", "Free WiFi", "Swimming Pool", "Fitness Center", "Meeting Rooms"],
        phone: "(361) 358-6000",
        rating: 4.3,
        price: "$110/night"
    },
    {
        id: 4,
        name: "Holiday Inn Express & Suites New Iberia, Avery Island, LA",
        address: "318 W Hwy 90 Frontage Rd New Iberia, LA 70560-8397",
        fullAddress: "318 West Highway 90 Frontage Road, New Iberia, Louisiana 70560-8397, United States",
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        lat: 30.0036,
        lng: -91.8187,
        amenities: ["Free Breakfast", "Free WiFi", "Parking", "Swimming Pool", "Business Center"],
        phone: "(337) 365-6000",
        rating: 4.0,
        price: "$130/night"
    },
    {
        id: 5,
        name: "Fairfield Inn & Suites Buda, TX",
        address: "1500 Main Street Buda, TX 78610",
        fullAddress: "1500 Main Street, Buda, Texas 78610, United States",
        image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        lat: 30.0850,
        lng: -97.8400,
        amenities: ["Free Breakfast", "Free WiFi", "Parking", "Fitness Center", "Swimming Pool"],
        phone: "(512) 295-2000",
        rating: 4.2,
        price: "$140/night"
    },
    {
        id: 6,
        name: "Hampton Inn San Francisco, CA",
        address: "123 Market Street San Francisco, CA 94105",
        fullAddress: "123 Market Street, San Francisco, California 94105, United States",
        image: "https://images.unsplash.com/photo-1564501049418-3c27787d01e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        lat: 37.7749,
        lng: -122.4194,
        amenities: ["Free WiFi", "Fitness Center", "Business Center", "Restaurant", "Concierge"],
        phone: "(415) 123-4567",
        rating: 4.5,
        price: "$220/night"
    }
];

// Global Variables
let map;
let markers = [];
let currentHotelId = 1;
let isMapFullscreen = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initHotelList();
    initMap();
    initEventListeners();
    selectHotel(1); // Select first hotel by default
    updateHotelCount();
});

// Initialize Hotel List
function initHotelList() {
    const hotelList = document.getElementById('hotel-list');
    hotelList.innerHTML = '';
    
    hotels.forEach(hotel => {
        const hotelItem = document.createElement('div');
        hotelItem.className = 'hotel-item';
        hotelItem.dataset.id = hotel.id;
        hotelItem.innerHTML = `
            <div class="hotel-name">${hotel.name}</div>
            <div class="hotel-address">${hotel.address}</div>
            <div class="hotel-rating" style="margin-top: 5px; font-size: 12px; color: #f39c12;">
                ${'★'.repeat(Math.floor(hotel.rating))}${'☆'.repeat(5-Math.floor(hotel.rating))} ${hotel.rating}
            </div>
        `;
        
        hotelItem.addEventListener('click', () => selectHotel(hotel.id));
        hotelList.appendChild(hotelItem);
    });
}

// Initialize Map (Using Leaflet)
function initMap() {
    // Initialize map with USA center
    map = L.map('map').setView([39.8283, -98.5795], 4);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
}

// Initialize Event Listeners
function initEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') performSearch();
    });
    
    // Map controls
    document.getElementById('zoom-in').addEventListener('click', () => {
        map.zoomIn();
    });
    
    document.getElementById('zoom-out').addEventListener('click', () => {
        map.zoomOut();
    });
    
    document.getElementById('reset-map').addEventListener('click', () => {
        map.setView([39.8283, -98.5795], 4);
        clearMarkers();
        if (currentHotelId) {
            showHotelOnMap(currentHotelId);
        }
    });
    
    // Toggle map fullscreen
    document.getElementById('toggle-map').addEventListener('click', toggleMapFullscreen);
    
    // Mobile map icon
    document.getElementById('mobile-map-icon').addEventListener('click', toggleMobileMap);
}

// Select a hotel
function selectHotel(hotelId) {
    currentHotelId = hotelId;
    const hotel = hotels.find(h => h.id === hotelId);
    
    if (!hotel) return;
    
    // Update active state in list
    document.querySelectorAll('.hotel-item').forEach(item => {
        item.classList.remove('active');
        if (parseInt(item.dataset.id) === hotelId) {
            item.classList.add('active');
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
    
    // Show hotel details
    showHotelDetails(hotel);
    
    // Show hotel on map
    showHotelOnMap(hotelId);
}

// Show hotel details
function showHotelDetails(hotel) {
    const detailsContainer = document.getElementById('hotel-details');
    
    // Create stars for rating
    const stars = '★'.repeat(Math.floor(hotel.rating)) + '☆'.repeat(5 - Math.floor(hotel.rating));
    
    // Create amenities HTML
    const amenitiesHTML = hotel.amenities.map(amenity => 
        `<span class="amenity"><i class="fas fa-check"></i> ${amenity}</span>`
    ).join('');
    
    detailsContainer.innerHTML = `
        <div class="hotel-details-content">
            <img src="${hotel.image}" alt="${hotel.name}" class="hotel-image">
            <h2 class="hotel-title">${hotel.name}</h2>
            
            <div class="hotel-info">
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <div>
                        <span style="background: #2ecc71; color: white; padding: 5px 10px; border-radius: 4px; font-weight: bold;">
                            ${hotel.price}
                        </span>
                        <span style="margin-left: 10px; color: #f39c12; font-weight: bold;">
                            ${stars} ${hotel.rating}/5
                        </span>
                    </div>
                    <div>
                        <button class="map-btn" onclick="showDirections(${hotel.lat}, ${hotel.lng})">
                            <i class="fas fa-directions"></i> Get Directions
                        </button>
                    </div>
                </div>
                
                <div class="hotel-full-address">
                    <h4><i class="fas fa-map-marker-alt"></i> Address</h4>
                    <p>${hotel.fullAddress}</p>
                    <p style="margin-top: 10px;"><i class="fas fa-phone"></i> ${hotel.phone}</p>
                </div>
                
                <div class="hotel-amenities">
                    <h4><i class="fas fa-concierge-bell"></i> Amenities</h4>
                    <div class="amenities-list">
                        ${amenitiesHTML}
                    </div>
                </div>
                
                <div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                    <h4><i class="fas fa-info-circle"></i> Hotel Information</h4>
                    <p>This hotel offers comfortable accommodation with modern amenities. Click on the map to see the exact location and get directions.</p>
                </div>
            </div>
        </div>
    `;
}

// Show hotel on map
function showHotelOnMap(hotelId) {
    const hotel = hotels.find(h => h.id === hotelId);
    if (!hotel) return;
    
    // Clear existing markers
    clearMarkers();
    
    // Add new marker
    const marker = L.marker([hotel.lat, hotel.lng])
        .addTo(map)
        .bindPopup(`
            <div style="padding: 10px;">
                <h3 style="margin: 0 0 10px 0; color: #1a2980;">${hotel.name}</h3>
                <p style="margin: 0 0 5px 0;">${hotel.address}</p>
                <p style="margin: 0 0 10px 0; color: #2ecc71; font-weight: bold;">${hotel.price}</p>
                <button onclick="showDirections(${hotel.lat}, ${hotel.lng})" 
                        style="background: #3498db; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">
                    <i class="fas fa-directions"></i> Directions
                </button>
            </div>
        `)
        .openPopup();
    
    markers.push(marker);
    
    // Center map on hotel
    map.setView([hotel.lat, hotel.lng], 12);
}

// Clear all markers from map
function clearMarkers() {
    markers.forEach(marker => {
        map.removeLayer(marker);
    });
    markers = [];
}

// Show directions
function showDirections(lat, lng) {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
}

// Search hotels
function performSearch() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    if (!searchTerm.trim()) {
        // If search is empty, show all hotels
        document.querySelectorAll('.hotel-item').forEach(item => {
            item.style.display = 'flex';
        });
        return;
    }
    
    let foundHotel = null;
    
    document.querySelectorAll('.hotel-item').forEach(item => {
        const hotelName = item.querySelector('.hotel-name').textContent.toLowerCase();
        const hotelAddress = item.querySelector('.hotel-address').textContent.toLowerCase();
        
        if (hotelName.includes(searchTerm) || hotelAddress.includes(searchTerm)) {
            item.style.display = 'flex';
            if (!foundHotel) {
                foundHotel = parseInt(item.dataset.id);
            }
        } else {
            item.style.display = 'none';
        }
    });
    
    // If a hotel is found, select it
    if (foundHotel) {
        selectHotel(foundHotel);
    }
}

// Toggle map fullscreen
function toggleMapFullscreen() {
    const mapSection = document.querySelector('.map-section');
    const toggleBtn = document.getElementById('toggle-map');
    
    if (!isMapFullscreen) {
        mapSection.style.position = 'fixed';
        mapSection.style.top = '0';
        mapSection.style.left = '0';
        mapSection.style.width = '100%';
        mapSection.style.height = '100%';
        mapSection.style.zIndex = '1000';
        mapSection.style.borderRadius = '0';
        toggleBtn.innerHTML = '<i class="fas fa-compress-alt"></i> Exit Full Screen';
        isMapFullscreen = true;
    } else {
        mapSection.style.position = '';
        mapSection.style.top = '';
        mapSection.style.left = '';
        mapSection.style.width = '';
        mapSection.style.height = '';
        mapSection.style.zIndex = '';
        mapSection.style.borderRadius = '12px';
        toggleBtn.innerHTML = '<i class="fas fa-expand-alt"></i> Full Screen';
        isMapFullscreen = false;
    }
    
    // Trigger map resize
    setTimeout(() => {
        map.invalidateSize();
    }, 300);
}

// Toggle mobile map visibility
function toggleMobileMap() {
    const mapSection = document.querySelector('.map-section');
    const currentDisplay = window.getComputedStyle(mapSection).display;
    
    if (currentDisplay === 'none' || currentDisplay === '') {
        mapSection.style.display = 'flex';
        document.getElementById('mobile-map-icon').innerHTML = '<i class="fas fa-times"></i>';
    } else {
        mapSection.style.display = 'none';
        document.getElementById('mobile-map-icon').innerHTML = '<i class="fas fa-map"></i>';
    }
}

// Update hotel count in footer
function updateHotelCount() {
    document.getElementById('hotel-count').textContent = `${hotels.length} hotels available`;
}