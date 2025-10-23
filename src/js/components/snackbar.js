// js/components/snackbar.js (Update this file)

export function createSnackbar() {
  const snackbar = document.createElement("div");
  const content = document.createElement("p");
  const actionButton = document.createElement("button");
  const actionIcon = document.createElement("span");

  snackbar.className = "snackbar";
  snackbar.id = "snackbar";
  content.id = "message";

  actionButton.className = "snackbar-action-button";
  actionButton.id = "snackbar-action-button";

  actionIcon.className = "material-symbols-outlined action-icon";
  actionIcon.textContent = "close";

  actionButton.appendChild(actionIcon);

  snackbar.appendChild(content);
  snackbar.appendChild(actionButton);
  document.body.appendChild(snackbar);

  actionButton.addEventListener("click", hideSnackbar);
}

export function hideSnackbar() {
  const snackbar = document.getElementById("snackbar");
  snackbar.classList.remove("show-snackbar");
}

export function showSnackbar(message, showActionIcon = false) {
  const snackbar = document.getElementById("snackbar");
  const snackbarMessage = document.getElementById("message");
  const actionButton = document.getElementById("snackbar-action-button");

  snackbarMessage.textContent = message;

  if (showActionIcon) {
    actionButton.style.display = "flex";

    snackbarMessage.style.flexGrow = "0";
  } else {
    actionButton.style.display = "none";

    snackbarMessage.style.flexGrow = "1";
  }
  snackbar.classList.add("show-snackbar");

  clearTimeout(window.snackbarTimeout);

  window.snackbarTimeout = setTimeout(() => {
    hideSnackbar();
  }, 3000);
}
