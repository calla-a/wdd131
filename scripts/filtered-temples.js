const today = new Date();
document.getElementById("currentyear").textContent = today.getFullYear();
document.getElementById("lastModified").textContent = `Last Modification: ${document.lastModified}`;

const hamburgerButton = document.querySelector("#menu");
const navigation = document.querySelector("nav");

hamburgerButton.addEventListener("click", function () {
    navigation.classList.toggle("open");
    hamburgerButton.classList.toggle("open");
});

const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },
    {
        templeName: "Quetzaltenango Guatemala",
        location: "Quetzaltenango, Guatemala",
        dedicated: "2011, December, 11",
        area: 12345,
        imageUrl:
            "https://www.churchofjesuschrist.org/imgs/61a9bf72e29c45210c113c3f70c8d80ceb388362/full/800%2C/0/default"
    },
    {
        templeName: "San Pedro Sula Honduras",
        location: "San Pedro Sula, Honduras",
        dedicated: "2024, October, 13",
        area: 13579,
        imageUrl:
            "https://www.churchofjesuschrist.org/imgs/usqhjku9xyrshqrwnaqaxs8onhrjxnruvehdhtcp/full/800%2C/0/default"
    },
    {
        templeName: "Tijuana Mexico",
        location: "Tijuana, Mexico",
        dedicated: "2015, December, 13",
        area: 24681,
        imageUrl:
            "https://www.churchofjesuschrist.org/imgs/d3082bac914b5045a3b1517b6fa25c587bf5fd42/full/800%2C/0/default"
    },
];

const templesContainer = document.querySelector(".album-grid");
const filterHeading = document.querySelector("main h2");

function createTempleCard(temple) {
    const card = document.createElement("article");
    card.classList.add("temple-card");

    const name = document.createElement("h3");
    name.textContent = temple.templeName;

    const location = document.createElement("p");
    location.innerHTML = `<span class="label">LOCATION:</span> ${temple.location}`;

    const dedicated = document.createElement("p");
    dedicated.innerHTML = `<span class="label">DEDICATED:</span> ${temple.dedicated}`;

    const size = document.createElement("p");
    size.innerHTML = `<span class="label">SIZE:</span> ${temple.area} sq ft`;

    const image = document.createElement("img");
    image.src = temple.imageUrl;
    image.alt = `${temple.templeName} Temple`;
    image.loading = "lazy";
    image.width = 400;
    image.height = 250;

    card.append(name, location, dedicated, size, image);
    return card;
}

function displayTemples(templeList) {
    if (!templesContainer) return;
    templesContainer.innerHTML = "";

    templeList.forEach((temple) => {
        templesContainer.appendChild(createTempleCard(temple));
    });
}

function getDedicatedYear(temple) {
    return Number(temple.dedicated.split(",")[0].trim());
}

function applyFilter(filterName) {
    const normalized = filterName.toLowerCase();
    if (filterHeading) {
        filterHeading.textContent = filterName;
    }

    if (normalized === "old") {
        displayTemples(temples.filter((temple) => getDedicatedYear(temple) < 1900));
    } else if (normalized === "new") {
        displayTemples(temples.filter((temple) => getDedicatedYear(temple) > 2000));
    } else if (normalized === "large") {
        displayTemples(temples.filter((temple) => temple.area > 90000));
    } else if (normalized === "small") {
        displayTemples(temples.filter((temple) => temple.area < 10000));
    } else {
        displayTemples(temples);
    }
}

document.querySelectorAll(".navigation a").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        applyFilter(link.textContent.trim());
        navigation.classList.remove("open");
        hamburgerButton.classList.remove("open");
    });
});

displayTemples(temples);