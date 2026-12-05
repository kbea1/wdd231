const cardsContainer = document.querySelector("#destination-cards");
const filterButtons = document.querySelectorAll(".filters button");
const resultCount = document.querySelector("#result-count");
const modal = document.querySelector("#destination-modal");
const modalTitle = document.querySelector("#modal-title");
const modalBody = document.querySelector("#modal-body");
const closeModalButton = document.querySelector("#close-modal");

let destinations = [];

export async function loadDestinations() {
    try {
        const response = await fetch("data/destinations.json");
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        destinations = await response.json();

        const savedRegion = localStorage.getItem("selectedRegion") || "all";
        showRegion(savedRegion);
    } catch (error) {
        cardsContainer.innerHTML = `<p class="error">Sorry, the destinations could not be loaded. Please try again later.</p>`;
    }
}

function showRegion(region) {
    const list = region === "all"
        ? destinations
        : destinations.filter(destination => destination.region === region);

    displayDestinations(list);
    resultCount.textContent = `Showing ${list.length} destinations`;

    filterButtons.forEach(button => {
        button.setAttribute("aria-pressed", button.dataset.region === region);
    });
}

function displayDestinations(list) {
    cardsContainer.innerHTML = list.map(destination => `
        <article class="destination-card">
            <h2>${destination.name}</h2>
            <p><strong>Region:</strong> ${destination.region}</p>
            <p><strong>Department:</strong> ${destination.department}</p>
            <p><strong>Altitude:</strong> ${destination.altitude.toLocaleString("en-US")} m</p>
            <button type="button" class="details-btn" data-id="${destination.id}">View details</button>
        </article>
    `).join("");
}

function openModal(id) {
    const destination = destinations.find(item => item.id === id);

    modalTitle.textContent = destination.name;
    modalBody.innerHTML = `
        <p>${destination.description}</p>
        <p><strong>Best season:</strong> ${destination.bestSeason}</p>
        <p><strong>Location:</strong> ${destination.department}, ${destination.region}</p>
    `;
    modal.showModal();
}

export function setupEvents() {
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const region = button.dataset.region;
            localStorage.setItem("selectedRegion", region);
            showRegion(region);
        });
    });

    cardsContainer.addEventListener("click", event => {
        const button = event.target.closest(".details-btn");
        if (button) {
            openModal(Number(button.dataset.id));
        }
    });

    closeModalButton.addEventListener("click", () => modal.close());

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.close();
        }
    });
}