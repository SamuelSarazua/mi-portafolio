export function createContact() {
  const section = document.createElement("section");
  section.id = "contacto";
  section.classList.add("section");

  const h2 = document.createElement("h2");
  h2.textContent = "Contacto";

  const p1 = document.createElement("p");
  p1.textContent = "Puedes escribirme a:";

  const email = document.createElement("a");
  email.href = "mailto:samuelsarazua@gmail.com";
  email.textContent = "📧 samuelsarazua@gmail.com";
  email.classList.add("btn");

  const p2 = document.createElement("p");
  p2.innerHTML = `O ver más en mi <a href="https://github.com/tuUsuario" target="_blank">GitHub</a>`;

  section.appendChild(h2);
  section.appendChild(p1);
  section.appendChild(email);
  section.appendChild(p2);

  return section;
}
