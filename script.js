// Approximate coordinates for Darjeeling area locations
const locations = [
    {
        id: 1,
        name: "Bagora (Baiyagura)",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A high-altitude hamlet (7150 ft) for quiet rejuvenation amidst mist and pristine nature.",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQqsP_LArUyd5xL2inuJePnKxa9YQ6LWCw6g&s",
        video: "https://www.youtube.com/embed/ff4LXAOxT84",
        latitude: 27.03,
        longitude: 88.26,
        category: "village"
    },
    {
        id: 2,
        name: "Batasia Loop",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A spiral railway track with a war memorial and stunning 360° views.",
        photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU7Yaq7yz2QZIzNb9gUzwB1FB5zJVZ0qcDEA&s",
        video: "https://www.youtube.com/embed/jWn22qfTe0Q",
        latitude: 27.00,
        longitude: 88.27,
        category: "monument"
    },
    {
        id: 3,
        name: "Bunkulung",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A quaint village with rivers, tea gardens, paddy, and cardamom fields.",
        photo: "https://www.taleof2backpackers.com/wp-content/uploads/2017/05/Bunkulung-11.jpg",
        video: "https://www.youtube.com/embed/DCdn5YA1ff0",
        latitude: 26.98,
        longitude: 88.29,
        category: "village"
    },
    {
        id: 4,
        name: "Chatakpur",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A small eco-village nestled in a forest, offering incredible sunrise views over Mt. Kanchenjunga.",
        photo: "https://i0.wp.com/www.sbsttourist.com/wp-content/uploads/2021/08/79a6ecf1-039c-423f-8bda-d72559605a34.jpg?fit=1024%2C768",
        video: "https://www.youtube.com/embed/B4ORUIg77u8",
        latitude: 26.95,
        longitude: 88.25,
        category: "village"
    },
    {
        id: 5,
        name: "Darjeeling Himalayan Railway",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A UNESCO World Heritage ride offering a nostalgic journey.",
        photo: "https://www.easeindiatrip.com/blog/wp-content/uploads/2025/01/Darjeeling-Himalayan-Railway-03-1024x542.jpg",
        video: "https://www.youtube.com/embed/HXmFcOCuikI",
        latitude: 27.04,
        longitude: 88.26,
        category: "monument"
    },
    {
        id: 6,
        name: "Darjeeling Ropeway",
        district: "Darjeeling",
        state: "West Bengal",
        description: "Offers aerial views of tea gardens and hills.",
        photo: "https://dwq3yv87q1b43.cloudfront.net/public/blogs/fit-in/1350x300/Blog_20241205-1107714368-1733399106.jpg",
        video: "https://www.youtube.com/embed/h8jH4zGTfe4",
        latitude: 27.04,
        longitude: 88.27,
        category: "nature"
    },
    {
        id: 7,
        name: "Ghoom Monastery",
        district: "Darjeeling",
        state: "West Bengal",
        description: "One of the oldest Tibetan Buddhist monasteries.",
        photo: "https://i.pinimg.com/736x/d9/0b/09/d90b09c2906c66aff29d2b4f355a6709.jpg",
        video: "https://www.youtube.com/embed/j9g-gzPAQFo",
        latitude: 27.01,
        longitude: 88.25,
        category: "religious"
    },
    {
        id: 8,
        name: "Happy Valley Tea Estate",
        district: "Darjeeling",
        state: "West Bengal",
        description: "Experience tea gardens and production at one of the world's highest estates.",
        photo: "https://www.kiomoi.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fkmadmin%2Fimage%2Fupload%2Fc_scale%2Cw_500%2Ff_auto%2Fv1618487578%2Fkiomoi%2FDarjeeling_Happy_Valley_Tea_Estate_1618487577155.jpg&w=3840&q=75",
        video: "https://www.youtube.com/embed/77P5gbSAjRc",
        latitude: 27.04,
        longitude: 88.25,
        category: "tea"
    },
    {
        id: 9,
        name: "Himalayan Mountaineering Institute (HMI)",
        district: "Darjeeling",
        state: "West Bengal",
        description: "Learn about mountaineering history and see exhibits.",
        photo: "https://hmidarjeeling.com/wp-content/uploads/2025/01/TSH_6579.jpg",
        video: "https://www.youtube.com/embed/9sVcIpoOwzA",
        latitude: 27.05,
        longitude: 88.26,
        category: "monument"
    },
    {
        id: 10,
        name: "Japanese Peace Pagoda Darjeeling",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A tranquil Buddhist stupa with beautiful statues and valley views.",
        photo: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/13/a3/25/13/japanese-peace-pagoda.jpg?w=1200&h=-1&s=1",
        video: "https://www.youtube.com/embed/YpoLk5Qulhs",
        latitude: 27.04,
        longitude: 88.28,
        category: "religious"
    },
    {
        id: 11,
        name: "Kurseong",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A quieter hill station known as the 'Land of White Orchids,' with its own unique charm.",
        photo: "https://s7ap1.scene7.com/is/image/incredibleindia/kurseong-darjeeling-west-bengal-2-musthead-hero?qlt=82&ts=1726643233230",
        video: "https://www.youtube.com/embed/iZRLFMrkdX4",
        latitude: 26.88,
        longitude: 88.28,
        category: "nature"
    },
    {
        id: 12,
        name: "Lamahatta",
        district: "Darjeeling",
        state: "West Bengal",
        description: "Features beautiful pine and dhupi forests, eco-parks, and heart-warming local hospitality.",
        photo: "https://dooars.info/wp-content/uploads/2019/03/Lamahatta-feel-the-thrill.jpg",
        video: "https://www.youtube.com/embed/s1LaoroLffQ",
        latitude: 27.08,
        longitude: 88.23,
        category: "nature"
    },
    {
        id: 13,
        name: "Latpanchar",
        district: "Darjeeling",
        state: "West Bengal",
        description: "Famous for birdwatching and its location within the Mahananda Wildlife Sanctuary.",
        photo: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/8d/68/38/humro-home-latpanchar.jpg?w=1200&h=1200&s=1",
        video: "https://www.youtube.com/embed/NyfptJYxnnw",
        latitude: 26.92,
        longitude: 88.22,
        category: "nature"
    },
    {
        id: 14,
        name: "Lepcha Jagat",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A haven of peace with forests, mountains, and clear views of Kanchenjunga, ideal for nature lovers.",
        photo: "https://dooars.info/wp-content/uploads/2019/02/laptcha2.jpg",
        video: "https://www.youtube.com/embed/WbKkxvRWn_A",
        latitude: 27.12,
        longitude: 88.18,
        category: "nature"
    },
    {
        id: 15,
        name: "Mahakal Temple",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A sacred spot on Observatory Hill.",
        photo: "https://servdharm.com/cdn/shop/articles/mahakal-temple-ujjain_1024x1024.webp?v=1681471765",
        video: "https://www.youtube.com/embed/u6EpijIrX1E",
        latitude: 27.03,
        longitude: 88.26,
        category: "religious"
    },
    {
        id: 16,
        name: "Mirik",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A charming town known for its serene Sumendu Lake, surrounded by tea estates.",
        photo: "https://nomadicweekends.com/blog/wp-content/uploads/2019/04/Mrik-Landscape.jpg",
        video: "https://www.youtube.com/embed/Zux6tlF9R5k",
        latitude: 26.89,
        longitude: 88.19,
        category: "nature"
    },
    {
        id: 17,
        name: "Padmaja Naidu Himalayan Zoological Park",
        district: "Darjeeling",
        state: "West Bengal",
        description: "Home to rare Himalayan species like snow leopards and red pandas, also houses the Mountaineering Institute.",
        photo: "https://static.toiimg.com/img/116113175/Master.jpg",
        video: "https://www.youtube.com/embed/yvpzVYWwWuo",
        latitude: 27.05,
        longitude: 88.26,
        category: "nature"
    },
    {
        id: 18,
        name: "Rangaroon",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A sleepy hamlet amidst clouds and hills, offering stunning vistas and serenity.",
        photo: "https://www.riddhimart.com/DestImages/Rangaroon-Rangaroon-homestay.jpg",
        video: "https://www.youtube.com/embed/XZRgaWIb1-A",
        latitude: 27.10,
        longitude: 88.20,
        category: "village"
    },
    {
        id: 19,
        name: "Rock Garden & Ganga Maya Park",
        district: "Darjeeling",
        state: "West Bengal",
        description: "Terraced gardens with waterfalls.",
        photo: "https://s7ap1.scene7.com/is/image/incredibleindia/rock-garden-and-ganga-maya-park-darjeeling-west-bengal-4-attr-hero?qlt=82&ts=1726643281516",
        video: "https://www.youtube.com/embed/VCMVKIz0PeI",
        latitude: 27.01,
        longitude: 88.29,
        category: "nature"
    },
    {
        id: 20,
        name: "Sandakphu & Singalila National Park",
        district: "Darjeeling",
        state: "West Bengal",
        description: "For trekkers seeking higher Himalayan.",
        photo: "https://www.goldentriangletour.com/userfiles/Songs-of-Singalila-insides6.jpg",
        video: "https://www.youtube.com/embed/b5CDkACAJMQ",
        latitude: 27.11,
        longitude: 88.00,
        category: "nature"
    },
    {
        id: 21,
        name: "Singtom Tea Estate",
        district: "Darjeeling",
        state: "West Bengal",
        description: "One of Darjeeling's oldest estates, offering immersive tea tourism experiences.",
        photo: "https://media-cdn.tripadvisor.com/media/photo-s/1d/74/c5/e7/entrance-lawn.jpg",
        video: "https://www.youtube.com/embed/wBSvrIlEY2k",
        latitude: 26.95,
        longitude: 88.24,
        category: "tea"
    },
    {
        id: 22,
        name: "Sittong",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A cluster of villages in the orange belt, offering lush landscapes and local life.",
        photo: "https://res.cloudinary.com/deelfyzv8/image/upload/v1755090967/TourKingdom/packages/sittong--tinchuley-2.jpg",
        video: "https://www.youtube.com/embed/-jpZ07ach_k",
        latitude: 26.93,
        longitude: 88.21,
        category: "village"
    },
    {
        id: 23,
        name: "Tabakoshi",
        district: "Darjeeling",
        state: "West Bengal",
        description: "A beautiful river valley village with tea gardens and excellent homestays.",
        photo: "https://www.riversidedwelling.in/wp-content/uploads/2020/03/Tabakoshi-offbeat-eco-Homestay-Riverside-Dwelling-Rangbang-Valley.jpg",
        video: "https://www.youtube.com/embed/pGce2cBFAjE",
        latitude: 26.90,
        longitude: 88.23,
        category: "village"
    },
    {
        id: 24,
        name: "Tiger Hill",
        district: "Darjeeling",
        state: "West Bengal",
        description: "Famous for panoramic sunrise views over Kanchenjunga and Everest.",
        photo: "https://s7ap1.scene7.com/is/image/incredibleindia/tiger-hill-darjeeling-west-bengal-1-attr-hero?qlt=82&ts=1726643210594",
        video: "https://www.youtube.com/embed/JPxOZCwl9Z8",
        latitude: 27.02,
        longitude: 88.30,
        category: "nature"
    },
    {
        id: 25,
        name: "Tinchuley",
        district: "Darjeeling",
        state: "West Bengal",
        description: "Known for panoramic views, orange orchards, and a tranquil atmosphere, perfect for disconnecting.",
        photo: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/2b/82/4b/tinchuley-village.jpg?w=1200&h=-1&s=1",
        video: "https://www.youtube.com/embed/_sVCbDJUwps",
        latitude: 26.94,
        longitude: 88.20,
        category: "village"
    }
];

// Initialize map
let map;
let markers = [];
let activeFilters = ['village', 'monument', 'nature', 'religious', 'tea'];

// Category icons and colors
const categoryIcons = {
    village: 'fas fa-home',
    monument: 'fas fa-landmark',
    nature: 'fas fa-tree',
    religious: 'fas fa-pray',
    tea: 'fas fa-mug-hot'
};

const categoryColors = {
    village: '#4CAF50',
    monument: '#FF9800',
    nature: '#2196F3',
    religious: '#9C27B0',
    tea: '#795548'
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    populateLocationDropdown();
    setupEventListeners();
});

function initializeMap() {
    // Center map on Darjeeling
    map = L.map('map').setView([27.0410, 88.2667], 11);
    
    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Add markers for each location
    addMarkersToMap();
}

function addMarkersToMap() {
    // Clear existing markers
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    
    // Filter locations based on active filters
    const filteredLocations = locations.filter(location => 
        activeFilters.includes(location.category)
    );
    
    // Add markers for filtered locations
    filteredLocations.forEach(location => {
        const marker = L.marker([location.latitude, location.longitude], {
            icon: L.divIcon({
                className: 'custom-marker',
                html: `<div style="background-color: ${categoryColors[location.category]}; 
                       width: 28px; height: 28px; border-radius: 50%; 
                       border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);
                       display: flex; align-items: center; justify-content: center;
                       cursor: pointer;">
                       <i class="${categoryIcons[location.category]}" style="color: white; font-size: 14px;"></i>
                      </div>`
            })
        });
        
        // Create popup content WITHOUT the photo link
        const popupContent = `
            <div class="popup-content">
                <h3 class="popup-title">${location.name}</h3>
                <div class="popup-image" style="background-image: url('${location.photo}')"></div>
                <p class="popup-description">${location.description}</p>
                <div class="popup-details">
                    <p><strong>District:</strong> ${location.district}</p>
                    <p><strong>Type:</strong> <span style="color: ${categoryColors[location.category]}">
                        ${location.category.charAt(0).toUpperCase() + location.category.slice(1)}
                    </span></p>
                </div>
                <div class="popup-links">
                    <a href="#" class="video-link" data-video="${location.video}">
                        <i class="fab fa-youtube"></i> Watch Video
                    </a>
                </div>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        marker.addTo(map);
        markers.push(marker);
        
        // Add click event to marker to play video
        marker.on('popupopen', function() {
            const popup = marker.getPopup();
            const popupElement = popup.getElement();
            
            // Add click event to video link
            const videoLink = popupElement.querySelector('.video-link');
            if (videoLink) {
                videoLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    playVideo(location.video, location.name);
                });
            }
        });
    });
}

function populateLocationDropdown() {
    const dropdown = document.getElementById('locationDropdown');
    
    // Add options for each location
    locations.forEach(location => {
        const option = document.createElement('option');
        option.value = location.id;
        option.textContent = `${location.name} (${location.category.charAt(0).toUpperCase() + location.category.slice(1)})`;
        dropdown.appendChild(option);
    });
}

function playVideo(videoUrl, locationName) {
    const videoPlayer = document.getElementById('videoPlayer');
    const videoPlaceholder = document.getElementById('videoPlaceholder');
    
    // Set the video source
    videoPlayer.src = videoUrl;
    
    // Show video player and hide placeholder
    videoPlayer.classList.add('active');
    videoPlaceholder.style.display = 'none';
    
    // Update video panel title
    document.querySelector('.video-panel h3').innerHTML = 
        `<i class="fab fa-youtube"></i> ${locationName} Video`;
}

function setupEventListeners() {
    // Location dropdown change event
    document.getElementById('locationDropdown').addEventListener('change', function() {
        const selectedId = parseInt(this.value);
        if (selectedId) {
            const location = locations.find(loc => loc.id === selectedId);
            if (location) {
                // Center map on selected location
                map.setView([location.latitude, location.longitude], 14);
                
                // Open popup for the selected location
                markers.forEach(marker => {
                    const markerLatLng = marker.getLatLng();
                    if (markerLatLng.lat === location.latitude && markerLatLng.lng === location.longitude) {
                        marker.openPopup();
                    }
                });
            }
        }
    });
    
    // Filter checkboxes
    document.querySelectorAll('.category-filter').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                activeFilters.push(this.value);
            } else {
                activeFilters = activeFilters.filter(filter => filter !== this.value);
            }
            addMarkersToMap();
        });
    });
    
    // Map controls
    document.getElementById('resetView').addEventListener('click', function() {
        map.setView([27.0410, 88.2667], 11);
        document.getElementById('locationDropdown').value = '';
    });
    
    document.getElementById('showAll').addEventListener('click', function() {
        // Check all filter checkboxes
        document.querySelectorAll('.category-filter').forEach(checkbox => {
            checkbox.checked = true;
        });
        activeFilters = ['village', 'monument', 'nature', 'religious', 'tea'];
        addMarkersToMap();
    });
    
    // Video player close functionality
    const videoPlayer = document.getElementById('videoPlayer');
    const videoPlaceholder = document.getElementById('videoPlaceholder');
    
    // When video ends, show placeholder again
    videoPlayer.addEventListener('ended', function() {
        videoPlayer.classList.remove('active');
        videoPlaceholder.style.display = 'flex';
        document.querySelector('.video-panel h3').innerHTML = 
            `<i class="fab fa-youtube"></i> Video Player`;
    });
    
    // Also show placeholder if there's an error loading video
    videoPlayer.addEventListener('error', function() {
        videoPlayer.classList.remove('active');
        videoPlaceholder.style.display = 'flex';
        videoPlaceholder.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            <p>Video cannot be loaded. Please try another location.</p>
        `;
    });
}