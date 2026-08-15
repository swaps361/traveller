/* =========================================================
   TRAVEL DIARIES
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   TRAVEL DIARIES DATA
========================================================= */

const cities = [

    {
        name: "Bhubaneswar",

        coverImage:
            "images/bhubaneswar/lingraj.jpeg",

        shortDescription:
            "The temple city known for heritage, culture and ancient architecture.",

        gallery: [

            {
                title: "Adventure With Friends",

                image:
                    "images/bhubaneswar/me1.jpg",

                description:
                    "A snapshot of friendship and exploration during a day surrounded by nature."
            },

            {
                title: "Sloth Bear Encounter",

                image:
                    "images/bhubaneswar/bear.jpg",

                description:
                    "A rare glimpse of a sloth bear amidst the greenery of Nandankanan Zoological Park."
            },

            {
                title: "Dinosaur Park",

                image:
                    "images/Bhubaneswar/dino.jpg",

                description:
                    "A giant dinosaur replica at Nandankanan Zoological Park, one of Bhubaneswar's popular family attractions."
            },

            {
                title: "Memorable Moments",

                image:
                    "images/bhubaneswar/lipika.jpg",

                description:
                    "A cherished memory captured during a relaxing day spent exploring the city."
            },

            {
                title: "Creative Workshop",

                image:
                    "images/Bhubaneswar/craft1.jpg",

                description:
                    "A behind-the-scenes moment from a creative event where participants prepared for stage performances and activities."
            },

            {
                title: "Lingaraj Temple",

                image:
                    "images/bhubaneswar/lingraj.jpeg",

                description:
                    "The iconic Lingaraj Temple showcasing the magnificent Kalinga style of architecture and Odisha's rich heritage."
            },

            {
                title: "Friends & Conversations",

                image:
                    "images/bhubaneswar/Mahi2.jpg",

                description:
                    "A candid moment filled with conversations, laughter, and unforgettable companionship."
            },

            {
                title: "Evening Celebration",

                image:
                    "images/bhubaneswar/Mahi_bday.jpg",

                description:
                    "Celebrating special moments together and creating memories that last a lifetime."
            },

            {
                title: "Music in Nature",

                image:
                    "images/bhubaneswar/guitar.jpg",

                description:
                    "A peaceful moment enjoying music while surrounded by the beauty of nature."
            }

        ]
    },


    {
        name: "Goa",

        coverImage:
            "images/goa/baga.png",

        shortDescription:
            "A coastal paradise filled with beaches, sunsets, luxury stays, and unforgettable culinary experiences.",

        gallery: [

            {
                title: "Baga Beach",

                image:
                    "images/goa/baga.png",

                description:
                    "One of Goa's most famous beaches, known for its golden sands, vibrant atmosphere, and stunning coastal views."
            },

            {
                title: "Morning at Baga Beach",

                image:
                    "images/goa/baga3.png",

                description:
                    "A beautiful morning at Baga Beach surrounded by clear skies, soft sands, and endless ocean views."
            },

            {
                title: "Beachside Leisure",

                image:
                    "images/goa/baga2.png",

                description:
                    "Relaxing by the shoreline under colorful umbrellas while enjoying the refreshing sea breeze."
            },

            {
                title: "Beach Memories",

                image:
                    "images/goa/me1.png",

                description:
                    "Capturing memorable moments by the Arabian Sea while enjoying the lively beach atmosphere."
            },

            {
                title: "Luxury Resort Stay",

                image:
                    "images/goa/resort.png",

                description:
                    "Enjoying the comfort and elegance of a premium resort stay during the Goa vacation."
            },

            {
                title: "Breakfast Buffet",

                image:
                    "images/goa/bufe_breakfast.png",

                description:
                    "Starting the day with a delicious breakfast spread featuring pastries, donuts, muffins, and refreshing beverages."
            },

            {
                title: "Grilled Chicken Skewers",

                image:
                    "images/goa/grilled_chicken.jpg",

                description:
                    "Perfectly grilled chicken skewers served with a creamy dip, delivering a flavorful dining experience."
            },

            {
                title: "Goan Seafood Delight",

                image:
                    "images/goa/king fish.jpg",

                description:
                    "Freshly prepared king fish served with fries and salad, showcasing Goa's famous coastal cuisine."
            },

            {
                title: "Resort Reflections",

                image:
                    "images/goa/me2.png",

                description:
                    "A memorable moment inside a luxurious resort surrounded by elegant interiors and warm hospitality."
            }

        ]
    },


    {
        name: "Mumbai",

        coverImage:
            "images/Mumbai/taj.jpg",

        shortDescription:
            "The City of Dreams, known for heritage architecture, iconic landmarks and vibrant city life.",

        gallery: [

            {
                title:
                    "Chhatrapati Shivaji Maharaj Terminus",

                image:
                    "images/Mumbai/csmt.jpg",

                description:
                    "A UNESCO World Heritage Site renowned for its stunning Victorian Gothic architecture and historical significance."
            },

            {
                title: "Friends",

                image:
                    "images/Mumbai/friends.jpg",

                description:
                    "Exploring the city together and creating unforgettable memories."
            },

            {
                title: "Monsoon Cycling",

                image:
                    "images/Mumbai/cycling.png",

                description:
                    "A refreshing late-evening cycling ride through Mumbai's rain-soaked streets, capturing the city's vibrant monsoon atmosphere."
            },

            {
                title: "Sir Cowasji Jehangir Hall",

                image:
                    "images/Mumbai/colaba.jpg",

                description:
                    "A magnificent example of colonial-era architecture reflecting Mumbai's rich educational heritage."
            },

            {
                title: "Historic Heritage Landmark",

                image:
                    "images/Mumbai/csmt1.jpg",

                description:
                    "Intricate architectural details that showcase Mumbai's timeless Victorian-era craftsmanship."
            },

            {
                title: "Byculla Zoo",

                image:
                    "images/Mumbai/zoo2.jpg",

                description:
                    "An impressive crocodile display highlighting one of nature's oldest and most powerful reptiles."
            },

            {
                title: "Spotted Deer Habitat",

                image:
                    "images/mumbai/zoo1.jpg",

                description:
                    "Graceful spotted deer resting peacefully within the lush surroundings of the zoological park."
            },

            {
                title: "Bhau Daji Lad Museum",

                image:
                    "images/mumbai/meuseum2.jpg",

                description:
                    "A beautiful heritage museum preserving Mumbai's cultural, artistic, and historical legacy."
            },

            {
                title: "Bhau Daji Lad Museum",

                image:
                    "images/mumbai/meuseum3.jpg",

                description:
                    "Admiring the magnificent heritage architecture of Mumbai's oldest museum during the golden hours of dusk."
            },

            {
                title: "Gateway of India",

                image:
                    "images/mumbai/indiagate.jpg",

                description:
                    "Mumbai's most iconic waterfront monument, welcoming visitors from across the world."
            },

            {
                title: "Film City Entrance",

                image:
                    "images/mumbai/Kondana_caves.jpg",

                description:
                    "The famous gateway to Mumbai's cinematic world, surrounded by lush greenery and creative energy."
            },

            {
                title: "Elephanta Caves",

                image:
                    "images/mumbai/elephanta.jpg",

                description:
                    "Historic rock-cut cave temples located on Elephanta Island."
            },

            {
                title: "Elephanta Caves Entrance",

                image:
                    "images/mumbai/elephanta1.jpg",

                description:
                    "The grand rock-cut entrance to the ancient Elephanta Caves, a UNESCO World Heritage treasure."
            },

            {
                title: "Ancient Stone Sculpture",

                image:
                    "images/mumbai/elephanta2.jpg",

                description:
                    "An impressive centuries-old stone carving showcasing the artistic brilliance of the Elephanta Cave craftsmen."
            },

            {
                title: "The Taj Mahal Palace",

                image:
                    "images/mumbai/taj.jpg",

                description:
                    "Mumbai's iconic luxury hotel overlooking the Arabian Sea."
            },

            {
                title: "The Taj Mahal Palace at Night",

                image:
                    "images/mumbai/taj_2.jpeg",

                description:
                    "The iconic Taj Mahal Palace illuminated against the evening sky, creating one of Mumbai's most breathtaking waterfront views."
            },

            {
                title: "Common Leopard Exhibit",

                image:
                    "images/mumbai/meuseum1.jpg",

                description:
                    "A preserved leopard display showcasing one of India's most fascinating wild predators."
            }

        ]
    },


    {
        name: "Pune",

        coverImage:
            "pune-cover.jpg",

        shortDescription:
            "A city known for culture, education, forts, cafes and peaceful travel experiences.",

        gallery: []
    },


    {
        name: "Lonavala",

        coverImage:
            "lonavala-cover.jpg",

        shortDescription:
            "A scenic hill station famous for greenery, waterfalls, viewpoints and monsoon trips.",

        gallery: []
    },


    {
        name: "Bangalore",

        coverImage:
            "bangalore-cover.jpg",

        shortDescription:
            "The garden city with parks, modern lifestyle, cafes and memorable urban experiences.",

        gallery: []
    }

];


/* =========================================================
   GLOBAL VARIABLES
========================================================= */

let selectedCityIndex = null;

let currentGallery = [];

let currentModalIndex = 0;

let travelMap = null;


/* =========================================================
   DOM ELEMENTS
========================================================= */

const cityContainer =
    document.getElementById("cityContainer");

const citySearch =
    document.getElementById("citySearch");

const clearSearch =
    document.getElementById("clearSearch");

const cityCount =
    document.getElementById("cityCount");

const aboutCityCount =
    document.getElementById("aboutCityCount");

const aboutMemoryCount =
    document.getElementById("aboutMemoryCount");

const galleryContainer =
    document.getElementById("galleryContainer");

const selectedCityTitle =
    document.getElementById("selectedCityTitle");

const selectedCitySubTitle =
    document.getElementById("selectedCitySubTitle");

const cityDetails =
    document.getElementById("cityDetails");

const detailLocation =
    document.getElementById("detailLocation");

const detailMemories =
    document.getElementById("detailMemories");

const detailPlaces =
    document.getElementById("detailPlaces");

const imageModal =
    document.getElementById("imageModal");

const modalImage =
    document.getElementById("modalImage");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalCounter =
    document.getElementById("modalCounter");

const closeModalButton =
    document.getElementById("closeModal");

const modalPrev =
    document.getElementById("modalPrev");

const modalNext =
    document.getElementById("modalNext");

const menuToggle =
    document.getElementById("menuToggle");

const navbar =
    document.getElementById("navbar");

const header =
    document.getElementById("header");

const mapLoading =
    document.getElementById("mapLoading");


/* =========================================================
   TOTAL MEMORY COUNT
========================================================= */

function getTotalMemories() {

    return cities.reduce(
        (total, city) => {

            return total + city.gallery.length;

        },
        0
    );
}


/* =========================================================
   UPDATE COUNTERS
========================================================= */

function updateCounters(cityList = cities) {

    const totalCities =
        cityList.length;

    const totalMemories =
        cityList.reduce(
            (total, city) =>
                total + city.gallery.length,
            0
        );

    if (cityCount) {

        cityCount.textContent =
            `${totalCities} ${
                totalCities === 1
                    ? "destination"
                    : "destinations"
            }`;
    }

    if (aboutCityCount) {

        aboutCityCount.textContent =
            String(cities.length).padStart(2, "0");
    }

    if (aboutMemoryCount) {

        aboutMemoryCount.textContent =
            String(getTotalMemories()).padStart(2, "0");
    }
}


/* =========================================================
   RENDER CITY CARDS
========================================================= */

function renderCities(cityList = cities) {

    cityContainer.innerHTML = "";

    updateCounters(cityList);


    if (cityList.length === 0) {

        cityContainer.innerHTML = `

            <div class="empty-gallery">

                <div class="empty-icon">
                    ✦
                </div>

                <h3>
                    No city found
                </h3>

                <p>
                    Please try searching with another
                    city name.
                </p>

            </div>

        `;

        return;
    }


    cityList.forEach((city) => {

        const originalIndex =
            cities.findIndex(
                item =>
                    item.name === city.name
            );


        const cityCard =
            document.createElement("article");

        cityCard.className =
            "city-card";


        cityCard.innerHTML = `

            <div class="city-image">

                <img
                    src="${city.coverImage}"
                    alt="${city.name}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

            </div>


            <div class="city-info">

                <h3>
                    ${city.name}
                </h3>

                <p>
                    ${city.shortDescription}
                </p>

                <button
                    type="button"
                    class="view-diary-button"
                    data-city-index="${originalIndex}"
                >
                    View Diary
                </button>

            </div>

        `;


        const button =
            cityCard.querySelector(
                ".view-diary-button"
            );


        button.addEventListener(
            "click",
            () => {

                showGallery(originalIndex);

            }
        );


        cityContainer.appendChild(
            cityCard
        );

    });
}


/* =========================================================
   SHOW CITY GALLERY
========================================================= */

function showGallery(cityIndex) {

    const selectedCity =
        cities[cityIndex];


    if (!selectedCity) {
        return;
    }


    selectedCityIndex =
        cityIndex;


    currentGallery =
        selectedCity.gallery;


    /* =========================
       UPDATE HEADING
    ========================== */

    selectedCityTitle.textContent =
        `${selectedCity.name} Travel Memories`;

    selectedCitySubTitle.textContent =
        "Selected City Diary";


    /* =========================
       UPDATE DETAILS
    ========================== */

    cityDetails.style.display =
        "flex";


    detailLocation.textContent =
        selectedCity.name;


    detailMemories.textContent =
        String(
            selectedCity.gallery.length
        ).padStart(2, "0");


    detailPlaces.textContent =
        String(
            selectedCity.gallery.length
        ).padStart(2, "0");


    /* =========================
       CLEAR GALLERY
    ========================== */

    galleryContainer.innerHTML = "";


    /* =========================
       NO IMAGES
    ========================== */

    if (
        !selectedCity.gallery ||
        selectedCity.gallery.length === 0
    ) {

        galleryContainer.innerHTML = `

            <div class="empty-gallery">

                <div class="empty-icon">
                    ✦
                </div>

                <h3>
                    ${selectedCity.name}
                    Gallery Coming Soon
                </h3>

                <p>
                    Images for
                    ${selectedCity.name}
                    will be added later.
                </p>

            </div>

        `;

        scrollToGallery();

        return;
    }


    /* =========================
       CREATE GALLERY CARDS
    ========================== */

    selectedCity.gallery.forEach(
        (item, index) => {

            const galleryCard =
                document.createElement("article");


            galleryCard.className =
                "gallery-card";


            galleryCard.innerHTML = `

                <div class="gallery-image">

                    <img
                        src="${item.image}"
                        alt="${item.title}"
                        loading="lazy"
                    >

                </div>


                <div class="gallery-content">

                    <h3>
                        ${item.title}
                    </h3>

                    <p>
                        ${item.description}
                    </p>

                </div>

            `;


            galleryCard.addEventListener(
                "click",
                () => {

                    openModal(index);

                }
            );


            galleryContainer.appendChild(
                galleryCard
            );

        }
    );


    scrollToGallery();
}


/* =========================================================
   SCROLL TO GALLERY
========================================================= */

function scrollToGallery() {

    setTimeout(() => {

        const gallerySection =
            document.getElementById(
                "gallery-section"
            );


        if (gallerySection) {

            gallerySection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    }, 100);
}


/* =========================================================
   SEARCH CITY
========================================================= */

function searchCity() {

    const searchValue =
        citySearch.value
            .trim()
            .toLowerCase();


    const filteredCities =
        cities.filter(
            city =>
                city.name
                    .toLowerCase()
                    .includes(searchValue)
        );


    renderCities(
        filteredCities
    );
}


/* =========================================================
   CLEAR SEARCH
========================================================= */

function clearCitySearch() {

    citySearch.value = "";

    renderCities(cities);

    citySearch.focus();
}


/* =========================================================
   OPEN MODAL
========================================================= */

function openModal(galleryIndex) {

    if (
        !currentGallery ||
        !currentGallery.length
    ) {
        return;
    }


    currentModalIndex =
        galleryIndex;


    updateModal();


    imageModal.classList.add(
        "active"
    );


    document.body.classList.add(
        "modal-open"
    );
}


/* =========================================================
   UPDATE MODAL
========================================================= */

function updateModal() {

    const item =
        currentGallery[
            currentModalIndex
        ];


    if (!item) {
        return;
    }


    modalImage.src =
        item.image;

    modalImage.alt =
        item.title;

    modalTitle.textContent =
        item.title;

    modalDescription.textContent =
        item.description;


    modalCounter.textContent =
        `${currentModalIndex + 1} / ${
            currentGallery.length
        }`;


    /* =========================
       PREVIOUS / NEXT STATE
    ========================== */

    if (
        currentGallery.length <= 1
    ) {

        modalPrev.style.display =
            "none";

        modalNext.style.display =
            "none";

    } else {

        modalPrev.style.display =
            "block";

        modalNext.style.display =
            "block";
    }
}


/* =========================================================
   PREVIOUS IMAGE
========================================================= */

function showPreviousImage() {

    if (
        !currentGallery.length
    ) {
        return;
    }


    currentModalIndex =
        (
            currentModalIndex -
            1 +
            currentGallery.length
        ) %
        currentGallery.length;


    updateModal();
}


/* =========================================================
   NEXT IMAGE
========================================================= */

function showNextImage() {

    if (
        !currentGallery.length
    ) {
        return;
    }


    currentModalIndex =
        (
            currentModalIndex +
            1
        ) %
        currentGallery.length;


    updateModal();
}


/* =========================================================
   CLOSE MODAL
========================================================= */

function closeModal() {

    imageModal.classList.remove(
        "active"
    );


    document.body.classList.remove(
        "modal-open"
    );


    modalImage.src = "";
}


/* =========================================================
   MODAL EVENTS
========================================================= */

closeModalButton.addEventListener(
    "click",
    closeModal
);


modalPrev.addEventListener(
    "click",
    showPreviousImage
);


modalNext.addEventListener(
    "click",
    showNextImage
);


imageModal.addEventListener(
    "click",
    function (event) {

        if (
            event.target === imageModal
        ) {

            closeModal();

        }

    }
);


/* =========================================================
   KEYBOARD CONTROLS
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            !imageModal.classList.contains(
                "active"
            )
        ) {
            return;
        }


        if (
            event.key === "Escape"
        ) {

            closeModal();

        }


        if (
            event.key === "ArrowLeft"
        ) {

            showPreviousImage();

        }


        if (
            event.key === "ArrowRight"
        ) {

            showNextImage();

        }

    }
);


/* =========================================================
   MOBILE MENU
========================================================= */

menuToggle.addEventListener(
    "click",
    function () {

        const isOpen =
            navbar.classList.toggle(
                "active"
            );


        menuToggle.classList.toggle(
            "active"
        );


        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    }
);


/* =========================================================
   CLOSE MOBILE MENU
========================================================= */

navbar.querySelectorAll("a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navbar.classList.remove(
                    "active"
                );

                menuToggle.classList.remove(
                    "active"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    });


/* =========================================================
   HEADER SCROLL EFFECT
========================================================= */

window.addEventListener(
    "scroll",
    function () {

        if (
            window.scrollY > 50
        ) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }
);


/* =========================================================
   SEARCH EVENTS
========================================================= */

citySearch.addEventListener(
    "input",
    searchCity
);


clearSearch.addEventListener(
    "click",
    clearCitySearch
);


/* =========================================================
   LEAFLET MAP
========================================================= */

function initializeTravelMap() {

    const mapElement =
        document.getElementById(
            "travelMap"
        );


    if (!mapElement) {

        console.error(
            "Map container not found."
        );

        return;
    }


    if (
        typeof L === "undefined"
    ) {

        console.error(
            "Leaflet library was not loaded."
        );


        mapLoading.textContent =
            "Map library could not be loaded.";

        return;
    }


    try {

        /* =========================
           CREATE MAP
        ========================== */

        travelMap =
            L.map(
                "travelMap",
                {
                    center: [
                        20.5937,
                        78.9629
                    ],

                    zoom: 5,

                    minZoom: 4,

                    maxZoom: 18,

                    zoomControl: true,

                    scrollWheelZoom: true
                }
            );


        /* =========================
           CARTO DARK MAP TILES
        ========================== */

        L.tileLayer(

            "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",

            {

                attribution:
                    '&copy; OpenStreetMap contributors &copy; CARTO',

                subdomains:
                    "abcd",

                maxZoom:
                    20,

                crossOrigin:
                    true

            }

        ).addTo(
            travelMap
        );


        /* =========================
           LOCATIONS
        ========================== */

        const locations = [

            {
                name: "Bhubaneswar",

                coordinates: [
                    20.2961,
                    85.8245
                ],

                cityIndex: 0
            },

            {
                name: "Goa",

                coordinates: [
                    15.2993,
                    74.1240
                ],

                cityIndex: 1
            },

            {
                name: "Mumbai",

                coordinates: [
                    19.0760,
                    72.8777
                ],

                cityIndex: 2
            },

            {
                name: "Pune",

                coordinates: [
                    18.5204,
                    73.8567
                ],

                cityIndex: 3
            },

            {
                name: "Lonavala",

                coordinates: [
                    18.7546,
                    73.4062
                ],

                cityIndex: 4
            },

            {
                name: "Bangalore",

                coordinates: [
                    12.9716,
                    77.5946
                ],

                cityIndex: 5
            }

        ];


        /* =========================
           CUSTOM MARKERS
        ========================== */

        locations.forEach(
            location => {

                const marker =
                    L.marker(
                        location.coordinates
                    )
                    .addTo(
                        travelMap
                    );


                marker.bindPopup(`

                    <div class="map-popup">

                        <div class="map-popup-title">
                            ${location.name}
                        </div>

                        <p>
                            Explore memories
                            from
                            ${location.name}.
                        </p>

                        <button
                            class="map-popup-button"
                            type="button"
                            onclick="showGallery(${location.cityIndex})"
                        >
                            View Diary
                        </button>

                    </div>

                `);

            }
        );


        /* =========================
           HIDE LOADING
        ========================== */

        setTimeout(
            () => {

                travelMap.invalidateSize();

                mapLoading.classList.add(
                    "hidden"
                );

            },
            700
        );


    } catch (error) {

        console.error(
            "Map initialization failed:",
            error
        );


        mapLoading.textContent =
            "Map could not be loaded. Please check your internet connection.";

    }

}


/* =========================================================
   INITIAL PAGE LOAD
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderCities();

        initializeTravelMap();

    }
);


/* =========================================================
   HANDLE WINDOW RESIZE
========================================================= */

window.addEventListener(
    "resize",
    function () {

        if (travelMap) {

            setTimeout(
                () => {

                    travelMap.invalidateSize();

                },
                200
            );

        }

    }
);

