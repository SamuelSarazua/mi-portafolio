export function createAbout() {
  const section = document.createElement("section");
  section.id = "sobre-mi";
  section.classList.add("section");

  const h2 = document.createElement("h2");
  h2.textContent = "Sobre mí";

  const p = document.createElement("p");
  p.textContent = "Soy estudiante de V Computación apasionado por el desarrollo web y creación de páginas web actualmente, me encuentro aprendiendo nuevas tecnologías y herramientas para mejorar mis habilidades.";

  section.appendChild(h2);
  section.appendChild(p);

  return section;
}
