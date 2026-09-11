import { FOOTER_DATA } from "./data.js";

const STORAGE_KEY = "abstrite_solicitudes";
const THEME_KEY = "abstrite_theme";

const footerLinksElement = document.querySelector(".footer__links");
const buscadorElement = document.getElementById("buscador");
const formRequestElement = document.getElementById("form-solicitud");
const themeToggleElement = document.getElementById("theme-toggle");
const themeIconElement = document.querySelector(".theme-toggle__icon");

let allHelp = [];

function renderCards(helpCards, container) {
  const html = helpCards
    .map(
      (card) => `
   <article class="card" id="${card.id}">
      <div class="card__icon">
        <img src="${card.icon}" alt="" />
      </div>
      <div class="card__content">
        <h3 class="card__title">${card.title}</h3>
        <p class="card__description">${card.description}</p>
        <button class="btn btn--outline">Más información →</button>
      </div>
    </article>
  `,
    )
    .join("");

  container.setHTMLUnsafe(html);
}

function renderFooter() {
  const htmlColumns = FOOTER_DATA.map(
    (column) => `
    <div class="footer__column">
      <h4 class="footer__title">${column.title}</h4>
      <ul class="footer__link">
        ${column.links
          .map(
            (link) => `
          <li>
            <a href="${link.link}" target="_blank" rel="noopener noreferrer">
              ${link.label}
            </a>
          </li>
        `,
          )
          .join("")}
      </ul>
    </div>
  `,
  ).join("");

  footerLinksElement.setHTMLUnsafe(htmlColumns);
}

function filterHelpCards(text) {
  const textLower = text.toLowerCase().trim();
  if (textLower === "") {
    return allHelp;
  }

  return allHelp.filter((card) => {
    const title = card.title.toLowerCase();
    const description = card.description.toLowerCase();
    return title.includes(textLower) || description.includes(textLower);
  });
}

let debounceTimer;

buscadorElement.addEventListener("input", (event) => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    const text = event.target.value;
    const filteredCards = filterHelpCards(text);

    const contentElement = document.getElementById("themes-content");
    const statusElement = document.getElementById("themes-status");

    if (filteredCards.length === 0) {
      statusElement.innerHTML =
        '<p class="empty-message">No se encontraron temas que coincidan con la búsqueda.</p>';
      contentElement.innerHTML = "";
    } else {
      statusElement.innerHTML = "";
      renderCards(filteredCards, contentElement);
    }
  }, 300);
});

async function renderCardsAsync() {
  const statusElement = document.getElementById("themes-status");
  const contentElement = document.getElementById("themes-content");

  statusElement.innerHTML = '<div class="skeleton"></div>';
  contentElement.innerHTML = "";

  try {
    const response = await fetch("./data/help.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const helpCards = await response.json();

    allHelp = helpCards;

    statusElement.innerHTML = "";

    if (helpCards.length === 0) {
      statusElement.innerHTML = '<p class="empty-message">No hay temas disponibles.</p>';
    } else {
      renderCards(helpCards, contentElement);
    }
  } catch (error) {
    statusElement.innerHTML = `<p class="error-message">Error al cargar los temas: ${error.message}</p>`;
    contentElement.innerHTML = "";
  }
}

function saveRequest(request) {
  const requests = getSaveRequests();

  requests.push({
    ...request,
    timestamp: new Date().toLocaleString(),
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

const validators = {
  name: (valor) => valor.length >= 3 || "El nombre debe tener al menos 3 caracteres",
  email: (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor) || "Ingrese un correo válido",
  message: (valor) => valor.length >= 20 || "El mensaje debe tener al menos 20 caracteres",
};

formRequestElement.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(formRequestElement);
  const data = Object.fromEntries(formData);

  let formIsValid = true;

  Object.keys(validators).forEach((field) => {
    const input = formRequestElement.elements[field];
    const errorElement = formRequestElement.querySelector(`[data-error-for="${field}"]`);

    const validation = validators[field](data[field]);

    if (validation !== true) {
      errorElement.innerHTML = validation;
      input.classList.add("input--invalid");
      formIsValid = false;
    } else {
      input.classList.remove("input--invalid");
      errorElement.innerHTML = "";
    }
  });

  if (formIsValid) {
    saveRequest(data);
    formRequestElement.reset();

    formRequestElement.querySelectorAll(".input--invalid").forEach((el) => {
      el.classList.remove("input--invalid");
    });

    const successMsg = document.createElement("p");
    successMsg.className = "success-message";
    successMsg.textContent = "Solicitud enviada con éxito";
    formRequestElement.appendChild(successMsg);
    setTimeout(() => successMsg.remove(), 3000);
  }
});

function getSaveRequests() {
  const requests = localStorage.getItem(STORAGE_KEY);
  return requests ? JSON.parse(requests) : [];
}

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  themeIconElement.textContent = theme === "dark" ? "☀️" : "🌙";
}

const saveTheme = localStorage.getItem(THEME_KEY);
const systemTheme = getSystemTheme();
applyTheme(saveTheme || systemTheme);

themeToggleElement.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

renderCardsAsync();
renderFooter();
