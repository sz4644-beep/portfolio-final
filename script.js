const caption = document.querySelector("#project-caption");
const projectButton = document.querySelector("#project-button");

const originalCaption = caption.textContent.trim();
const originalLabel = projectButton.textContent;
let showingAlternate = false;

function switchCaption() {
  showingAlternate = !showingAlternate;
  caption.textContent = showingAlternate ? caption.dataset.detail : originalCaption;
  projectButton.textContent = showingAlternate ? "Show original caption" : originalLabel;
}

projectButton.addEventListener("click", switchCaption);