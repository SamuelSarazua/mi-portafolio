import { createHeader } from "./components/header.js";
import { createAbout } from "./components/about.js";
import { createProjects } from "./components/projects.js";
import { createContact } from "./components/contact.js";
import { createFooter } from "./components/footer.js";

// Punto de montaje
const app = document.getElementById("app");

// Crear toda la estructura
app.appendChild(createHeader());
app.appendChild(createAbout());
app.appendChild(createProjects());
app.appendChild(createContact());
app.appendChild(createFooter());
