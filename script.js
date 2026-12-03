const link = document.querySelector("#palette");
const button = document.querySelector("#theme");
const typeLink = document.querySelector("#type-css");
const typeButton = document.querySelector("#accessibility");

button.addEventListener("click", function () {
  const dark = link.getAttribute("href") === "styledark.css";
  link.setAttribute("href", dark ? "stylelight.css" : "styledark.css");
  if (dark) {
    button.textContent = "Dark mode";
  } else {
    button.textContent = "Light mode";
  }
});

typeButton.addEventListener("click", function () {
  const read = typeLink.getAttribute("href") === "accessibility.css";
  typeLink.setAttribute("href", read ? "style.css" : "accessibility.css");
  if (read) {
    typeButton.textContent = "Accessibility off";
  } else {
    typeButton.textContent = "Accessibility on";
  }
});
