import { FOOTER_DATA } from "./data.js";

const footerLinksElement = document.querySelector(".footer__links");
const buscadorElement = document.getElementById("buscador");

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

renderCardsAsync();
renderFooter();
