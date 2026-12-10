const navBtn = document.querySelector("#nav-btn");
const mainNav = document.querySelector("#main-nav");
const yearSpan = document.querySelector("#current-year");

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

if (navBtn && mainNav) {
    navBtn.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        navBtn.setAttribute("aria-expanded", String(isOpen));
    });
}

const zeldaGames = [
    "The Legend of Zelda (NES)",
    "Zelda II: The Adventure of Link",
    "A Link to the Past",
    "Link's Awakening",
    "Ocarina of Time",
    "Majora's Mask",
    "Oracle of Seasons",
    "Oracle of Ages",
    "Four Swords",
    "The Wind Waker",
    "Four Swords Adventures",
    "The Minish Cap",
    "Twilight Princess",
    "Phantom Hourglass",
    "Spirit Tracks",
    "Skyward Sword",
    "A Link Between Worlds",
    "Tri Force Heroes",
    "Breath of the Wild",
    "Tears of the Kingdom",
    "Echoes of Wisdom"
];

const topTenDungeons = [
    "Forest Temple (Twilight Princess)",
    "Lakebed Temple (Twilight Princess)",
    "Forsaken Fortress (The Wind Waker)",
    "Snowpeak Ruins (Twilight Princess)",
    "Tower of the Gods (The Wind Waker)",
    "City in the Sky (Twilight Princess)",
    "Earth Temple (The Wind Waker)",
    "Shadow Temple (Ocarina of Time)",
    "Ancient Cistern (Skyward Sword)",
    "Lanayru Mining Facility (Skyward Sword)"
];

const form = document.querySelector("#top-form");
const pageType = document.body.dataset.page;

if (form && (pageType === "games" || pageType === "dungeons")) {
    const optionsList = pageType === "games" ? zeldaGames : topTenDungeons;
    const selects = [
        document.querySelector("#pick-1"),
        document.querySelector("#pick-2"),
        document.querySelector("#pick-3")
    ];
    const extraSelect = document.querySelector("#extra-note");
    const resultBox = document.querySelector("#saved-result");
    const storageKey = `templeTop3_${pageType}`;

    selects.forEach((select) => {
        optionsList.forEach((item) => {
            const option = document.createElement("option");
            option.value = item;
            option.textContent = item;
            select.appendChild(option);
        });
    });

    function renderSaved(data) {
        if (!data || !resultBox) return;

        resultBox.textContent = "";

        const title = document.createElement("p");
        const titleStrong = document.createElement("strong");
        titleStrong.textContent = `Your Saved Top 3 (${pageType}):`;
        title.appendChild(titleStrong);

        const list = document.createElement("ol");
        [data.pick1, data.pick2, data.pick3].forEach((choice) => {
            const li = document.createElement("li");
            li.textContent = choice;
            list.appendChild(li);
        });

        const focus = document.createElement("p");
        const focusStrong = document.createElement("strong");
        focusStrong.textContent = "Focus: ";
        focus.appendChild(focusStrong);
        focus.append(data.extraNote);

        resultBox.append(title, list, focus);
        resultBox.classList.add("visible");
    }

    const savedRaw = localStorage.getItem(storageKey);
    if (savedRaw) {
        const savedData = JSON.parse(savedRaw);
        selects[0].value = savedData.pick1 || "";
        selects[1].value = savedData.pick2 || "";
        selects[2].value = savedData.pick3 || "";
        if (extraSelect && savedData.extraNote) {
            extraSelect.value = savedData.extraNote;
        }
        renderSaved(savedData);
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const data = {
            pick1: selects[0].value,
            pick2: selects[1].value,
            pick3: selects[2].value,
            extraNote: extraSelect ? extraSelect.value : ""
        };

        localStorage.setItem(storageKey, JSON.stringify(data));
        renderSaved(data);
    });
}

document.querySelectorAll("a.auto-link-text").forEach((link) => {
    const url = link.getAttribute("href");
    if (url && !link.textContent.trim()) {
        link.textContent = url;
    }
});