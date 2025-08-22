export function createHeader() {
  const header = document.createElement("header");
  header.classList.add("header");

  const h1 = document.createElement("h1");
  h1.textContent = "Samuel Sarazua";

  const nav = document.createElement("nav");
  const ul = document.createElement("ul");
  const secciones = [
    { texto: "Sobre mí", link: "#sobre-mi" },
    { texto: "Proyectos", link: "#proyectos" },
    { texto: "Contacto", link: "#contacto" }
  ];

  secciones.forEach(sec => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = sec.texto;
    a.href = sec.link;
    li.appendChild(a);
    ul.appendChild(li);
  });

  nav.appendChild(ul);
  header.appendChild(h1);
  header.appendChild(nav);

  return header;
}
