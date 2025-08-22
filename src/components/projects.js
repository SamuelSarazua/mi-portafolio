import { proyectos } from "../data/proyectos.js";

export function createProjects() {
  const section = document.createElement("section");
  section.id = "proyectos";
  section.classList.add("section");

  const h2 = document.createElement("h2");
  h2.textContent = "Mis Proyectos";

  const grid = document.createElement("div");
  grid.classList.add("grid-proyectos");

  proyectos.forEach(proyecto => {
    const card = document.createElement("div");
    card.classList.add("proyecto");

    const img = document.createElement("img");
    img.src = proyecto.imagen;
    img.alt = proyecto.titulo;

    const h3 = document.createElement("h3");
    h3.textContent = proyecto.titulo;

    const p = document.createElement("p");
    p.textContent = proyecto.descripcion;

    const a = document.createElement("a");
    a.href = proyecto.link;
    a.textContent = "Ver en GitHub";
    a.classList.add("btn");
    a.target = "_blank";

    card.appendChild(img);
    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(a);
    grid.appendChild(card);
  });

  section.appendChild(h2);
  section.appendChild(grid);

  return section;
}
