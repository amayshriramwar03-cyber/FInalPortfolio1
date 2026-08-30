/* =========================================================
   AMAY PORTFOLIO — JAVASCRIPT
   ========================================================= */


/* =========================================================
   SAFE ELEMENT HELPER
   ========================================================= */

function getElement(id) {

    return document.getElementById(id);

}


/* =========================================================
   MOBILE MENU
   ========================================================= */

const menuBtn = getElement("menuBtn");
const nav = getElement("nav");


if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("open");

        const icon =
            menuBtn.querySelector("i");

        if (icon) {

            icon.classList.toggle("fa-bars");

            icon.classList.toggle("fa-xmark");

        }

    });


    document
        .querySelectorAll("#nav a")
        .forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("open");

                const icon =
                    menuBtn.querySelector("i");

                if (icon) {

                    icon.classList.add("fa-bars");

                    icon.classList.remove("fa-xmark");

                }

            });

        });

}


/* =========================================================
   SCROLL REVEAL
   ========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "active"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.08
            }

        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}

else {

    revealElements.forEach(element => {

        element.classList.add("active");

    });

}


/* =========================================================
   ROTATING ROLE
   ========================================================= */

const role =
    getElement("role");


const roles = [

    "C++ & DSA Learner",

    "Cloud Computing Explorer",

    "Web Development Learner",

    "Cybersecurity Explorer"

];


let roleIndex = 0;


if (role) {

    setInterval(() => {

        roleIndex =
            (roleIndex + 1) %
            roles.length;


        role.animate(

            [
                {
                    opacity: 0,
                    transform:
                        "translateY(8px)"
                },

                {
                    opacity: 1,
                    transform:
                        "translateY(0)"
                }
            ],

            {
                duration: 500,
                easing: "ease-out"
            }

        );


        role.textContent =
            roles[roleIndex];

    }, 2500);

}


/* =========================================================
   MODAL SYSTEM
   ========================================================= */

function openModal(id) {

    const modal =
        getElement(id);


    if (!modal) {

        console.error(
            "Modal not found:",
            id
        );

        return;

    }


    modal.classList.add("open");

    document.body.classList.add(
        "modal-open"
    );

    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    if (id === "locationModal") {

        setTimeout(() => {

            initializeMap();

        }, 150);

    }

}


function closeModal(id) {

    const modal =
        getElement(id);


    if (!modal) return;


    modal.classList.remove("open");

    modal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "modal-open"
    );

}


/* =========================================================
   ESCAPE KEY
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {

            document
                .querySelectorAll(".modal.open")
                .forEach(modal => {

                    modal.classList.remove(
                        "open"
                    );

                    modal.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                });


            document.body.classList.remove(
                "modal-open"
            );

        }

    }
);


/* =========================================================
   LOCATIONS
   ========================================================= */

const locations = {

    home: {

        title:
            "Nanded, Maharashtra",

        address:
            "Nanded, Maharashtra, India",

        type:
            "HOME LOCATION",

        icon:
            "fa-house",

        coordinates:
            [19.160227, 77.314971],

        zoom:
            13,

        directions:
            "https://www.google.com/maps/dir/?api=1&destination=19.160227,77.314971"

    },


    school: {

        title:
            "Jawaharlal Nehru Vidyalaya",

        address:
            "Barbada, Naigaon, Dist. Nanded, Maharashtra",

        type:
            "SCHOOL LOCATION",

        icon:
            "fa-school",

        coordinates:
            [18.8512091, 77.5325991],

        zoom:
            15,

        directions:
            "https://www.google.com/maps/dir/?api=1&destination=18.8512091,77.5325991"

    }

};


let selectedLocation =
    "home";

let map = null;

let marker = null;


/* =========================================================
   OPEN LOCATION
   ========================================================= */

function openLocation(locationName) {

    if (!locations[locationName]) {

        locationName = "home";

    }


    selectedLocation =
        locationName;


    const location =
        locations[locationName];


    const mapType =
        getElement("mapType");

    const mapTitle =
        getElement("mapTitle");

    const mapAddress =
        getElement("mapAddress");

    const mapText =
        getElement("mapText");

    const mapIcon =
        getElement("mapIcon");

    const directionButton =
        getElement("directionButton");


    if (mapType)
        mapType.textContent =
            location.type;


    if (mapTitle)
        mapTitle.textContent =
            location.title;


    if (mapAddress)
        mapAddress.textContent =
            location.address;


    if (mapText)
        mapText.textContent =
            location.address;


    if (mapIcon)
        mapIcon.className =
            "fa-solid " +
            location.icon;


    if (directionButton)
        directionButton.href =
            location.directions;


    openModal(
        "locationModal"
    );

}


/* =========================================================
   LEAFLET MAP
   ========================================================= */

function initializeMap() {

    if (
        typeof L === "undefined"
    ) {

        console.error(
            "Leaflet library not loaded."
        );

        return;

    }


    const location =
        locations[selectedLocation];


    if (!map) {

        map =
            L.map("map", {

                zoomControl: true,

                scrollWheelZoom: true

            }).setView(

                location.coordinates,

                location.zoom

            );


        L.tileLayer(

            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

            {

                maxZoom: 19,

                attribution:
                    "&copy; OpenStreetMap contributors"

            }

        ).addTo(map);


        createMarker(location);

    }

    else {

        map.setView(

            location.coordinates,

            location.zoom,

            {
                animate: true
            }

        );


        if (marker) {

            map.removeLayer(marker);

        }


        createMarker(location);

    }


    setTimeout(() => {

        map.invalidateSize();

    }, 200);

}


/* =========================================================
   MAP MARKER
   ========================================================= */

function createMarker(location) {

    const markerIcon =
        L.divIcon({

            className:
                "amay-map-marker",

            html: `

                <div style="
                    width:34px;
                    height:34px;
                    border-radius:50%;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    background:#071727;
                    border:1px solid #59c5ff;
                    box-shadow:0 0 25px rgba(89,197,255,.7);
                    color:#59c5ff;
                    font-size:14px;
                ">

                    <i class="fa-solid ${location.icon}"></i>

                </div>

            `,

            iconSize:
                [34,34],

            iconAnchor:
                [17,17]

        });


    marker =
        L.marker(

            location.coordinates,

            {
                icon:
                    markerIcon
            }

        ).addTo(map);


    marker.bindPopup(`

        <div style="
            font-family:Arial;
            color:#111;
            min-width:180px;
        ">

            <strong>
                ${location.title}
            </strong>

            <br>

            <span style="
                font-size:11px;
            ">

                ${location.address}

            </span>

        </div>

    `).openPopup();

}


/* =========================================================
   BACK TO TOP
   ========================================================= */

const topButton =
    getElement("topBtn");


if (topButton) {

    window.addEventListener(
        "scroll",
        () => {

            if (
                window.scrollY > 500
            ) {

                topButton.classList.add(
                    "show"
                );

            }

            else {

                topButton.classList.remove(
                    "show"
                );

            }

        }
    );


    topButton.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================================
   CARD TILT
   ========================================================= */

document
    .querySelectorAll(
        ".skill, .locationCard, .stat"
    )
    .forEach(card => {


        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    ((y - centerY) /
                    centerY) * -3;


                const rotateY =
                    ((x - centerX) /
                    centerX) * 3;


                card.style.transform =
                    `perspective(700px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-6px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    });


/* =========================================================
   BACKGROUND PARALLAX
   ========================================================= */

document.addEventListener(
    "mousemove",
    event => {

        const x =
            (event.clientX /
            window.innerWidth) - .5;


        const y =
            (event.clientY /
            window.innerHeight) - .5;


        document
            .querySelectorAll(".floating")
            .forEach((icon, index) => {

                const strength =
                    (index + 1) * 3;


                icon.style.transform =
                    `translate(
                        ${x * strength}px,
                        ${y * strength}px
                    )`;

            });

    }
);


/* =========================================================
   SMOOTH NAVIGATION
   ========================================================= */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !targetId ||
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) return;


                event.preventDefault();


                target.scrollIntoView({

                    behavior:
                        "smooth",

                    block:
                        "start"

                });

            }
        );

    });


/* =========================================================
   PAGE LOAD
   ========================================================= */

window.addEventListener(
    "load",
    () => {

        document
            .querySelectorAll(
                ".hero .reveal"
            )
            .forEach(
                (element, index) => {

                    setTimeout(() => {

                        element.classList.add(
                            "active"
                        );

                    }, index * 120);

                }
            );

    }
);