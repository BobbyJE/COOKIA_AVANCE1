
const viewRoot = document.getElementById("viewRoot");
const backBtn = document.getElementById("backBtn");
const screenTag = document.getElementById("screenTag");

const routes = ["splash", "login", "register", "forgot"];

function getRoute() {
  const raw = (location.hash || "#splash").replace("#", "").trim();
  return routes.includes(raw) ? raw : "splash";
}

function setTag(route) {
  const map = {
    splash: "SPLASH",
    login: "Login",
    register: "Registrarse",
    forgot: "RESTAURAR CONTR"
  };
  screenTag.textContent = map[route] ?? route.toUpperCase();
}

function showBack(route) {
  backBtn.style.display = route === "splash" ? "none" : "inline-flex";
}

backBtn.addEventListener("click", () => {
  location.hash = "#login";
});


function logoSVG(size = 120) {
  return `
    <img
      src="assets/COOKIA.png"
      alt="Cookia logo"
      style="width:${size}px; height:auto; display:block;"
    />
  `;
}

function googleIcon() {
  return `
  <svg viewBox="0 0 24 24">
    <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8A6.3 6.3 0 1 1 12 5.7c1.8 0 3 .8 3.7 1.4l2.5-2.4C16.6 3.2 14.5 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4 9.6-9.7 0-.6-.1-1-.2-1.5H12z"/>
  </svg>`;
}

function instaIcon() {
  return `
  <svg viewBox="0 0 24 24">
    <path fill="#C13584" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z"/>
    <path fill="#fff" d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.7A3 3 0 1 1 15 12a3 3 0 0 1-3 3z"/>
    <circle cx="17.5" cy="6.6" r="1.2" fill="#fff"/>
  </svg>`;
}

function fbIcon() {
  return `
  <svg viewBox="0 0 24 24">
    <path fill="#1877F2" d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-2.9h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.4.7-1.4 1.4v1.7H16l-.4 2.9h-2v7A10 10 0 0 0 22 12z"/>
  </svg>`;
}

function socialRow() {
  return `
    <div class="or">o</div>
    <div class="social">
      <button class="social-btn" type="button" aria-label="Google">${googleIcon()}</button>
      <button class="social-btn" type="button" aria-label="Instagram">${instaIcon()}</button>
      <button class="social-btn" type="button" aria-label="Facebook">${fbIcon()}</button>
    </div>
  `;
}


function renderSplash() {
  viewRoot.innerHTML = `
    <div class="splash-frame">
      <div class="center-col" style="gap:0;">
        ${logoSVG(230)}
      </div>
    </div>
  `;

  setTimeout(() => {
    if (getRoute() === "splash") location.hash = "#login";
  }, 1600);
}

function renderLogin() {
  viewRoot.innerHTML = `
    <div class="center-col" style="justify-content:flex-start; padding-top:10px;">
      <div style="margin-top:4px;">
        ${logoSVG(72)}
      </div>

      <h1 class="title">Login</h1>

      <form class="form" id="loginForm">
        <input class="field" name="correo" placeholder="Correo" type="email" required />
        <input class="field" name="pass" placeholder="Contrasena" type="password" required />

        <div class="row-links">
          <a class="link" href="#register">Registrarse</a>
          <a class="link" href="#forgot">Olvide mi contrasena</a>
        </div>

        ${socialRow()}

        <p class="note">*Botones sociales solo demo.</p>
      </form>
    </div>
  `;

  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert(" Login presionado (demo).");
  });

  viewRoot.querySelectorAll(".social-btn").forEach(btn => {
    btn.addEventListener("click", () => alert(" Login social (demo)."));
  });
}

function renderRegister() {
  viewRoot.innerHTML = `
    <div class="center-col" style="justify-content:flex-start; padding-top:10px;">
      <div style="margin-top:4px;">
        ${logoSVG(72)}
      </div>

      <h1 class="title">Registrarse</h1>

      <form class="form" id="registerForm">
        <input class="field" name="nombre" placeholder="Nombre" type="text" required />
        <input class="field" name="usuario" placeholder="Usuario" type="text" required />
        <input class="field" name="correo" placeholder="Correo" type="email" required />
        <input class="field" name="pass" placeholder="Contrasena" type="password" required />
        <input class="field" name="pass2" placeholder="Confirmar contrasena" type="password" required />

        ${socialRow()}

        <p class="note">Al enviar, vuelve a Login (demo).</p>
      </form>
    </div>
  `;

  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const pass = e.target.pass.value;
    const pass2 = e.target.pass2.value;

    if (pass !== pass2) {
      alert("⚠️ Las contrasenas no coinciden.");
      return;
    }

    alert(" Registro presionado (demo).");
    location.hash = "#login";
  });

  viewRoot.querySelectorAll(".social-btn").forEach(btn => {
    btn.addEventListener("click", () => alert(" Registro social (demo)."));
  });
}

function renderForgot() {
  viewRoot.innerHTML = `
    <div class="center-col" style="justify-content:flex-start; padding-top:10px;">
      <div style="margin-top:4px;">
        ${logoSVG(72)}
      </div>

      <h1 class="title" style="font-size:34px;">Restaurar<br/>contrasena</h1>

      <form class="form" id="forgotForm" style="margin-top:0;">
        <input class="field" name="correo" placeholder="Correo" type="email" required />
        <input class="field" name="pass" placeholder="Nueva contrasena" type="password" required />
        <input class="field" name="pass2" placeholder="Confirmar contrasena" type="password" required />

        <button class="btn btn-primary center-btn" type="submit">ACEPTAR</button>
      </form>
    </div>
  `;

  document.getElementById("forgotForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const pass = e.target.pass.value;
    const pass2 = e.target.pass2.value;

    if (pass !== pass2) {
      alert(" Las contrasenas no coinciden.");
      return;
    }

    alert(" Contrasena actualizada (demo).");
    location.hash = "#login";
  });
}

function render() {
  const route = getRoute();
  setTag(route);
  showBack(route);

  if (route === "splash") renderSplash();
  if (route === "login") renderLogin();
  if (route === "register") renderRegister();
  if (route === "forgot") renderForgot();
}

window.addEventListener("hashchange", render);
window.addEventListener("load", () => {
  if (!location.hash) location.hash = "#splash";
  render();
});