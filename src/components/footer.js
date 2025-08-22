export function createFooter() {
  const footer = document.createElement("footer");
  const p = document.createElement("p");
  p.textContent = "© 2025 Samuel Sarazua - Portafolio";
  footer.appendChild(p);
  return footer;
}
