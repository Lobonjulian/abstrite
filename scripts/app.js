import { FOOTER_DATA, helpCards } from "./data.js";

const themesElement = document.getElementById("themes");
const footerLinksElement = document.querySelector(".footer__links");
function renderCards() {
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

  themesElement.setHTMLUnsafe(html);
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

renderCards();
renderFooter();
