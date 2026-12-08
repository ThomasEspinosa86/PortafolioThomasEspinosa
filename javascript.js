(function () {
  const output = document.getElementById("salida");
  const input = document.getElementById("comando");

  if (output && input) {
    const commands = {
      help: "Comandos disponibles: Ayuda, Quien Soy, Software, Soft skills, Experiencia, Proyectos, Educacion, Contacto, GitHub, Perfil, CV, clear.",
      whoami: "Thomas Leonardo Espinosa Castellanos. Desarrollador Fullstack en crecimiento · Desarrollador Java.",
      skills: "Java · Spring Boot · MySQL · SQL · HTML · CSS · JavaScript · React · API REST · Git/GitHub · Scrum.",
      soft: "Responsabilidad · trabajo en equipo · aprendizaje rápido · comunicación asertiva.",
      experience: "AE Colombia, Bogotá D.C. (enero–julio de 2026): desarrollador aprendiz. Normalización de bases de datos MySQL, documentación técnica, pruebas funcionales y Scrum.",
      education: "Tecnólogo en Análisis y Desarrollo de Software — SENA (abril de 2024–julio de 2026). Aplicación en Conceptos de Ciberseguridad — SENA (marzo–julio de 2025). Bootcamp Java Full Stack Jr. (octubre–diciembre de 2026).",
      contact: "Email: thomaspp0105@gmail.com · Teléfono: +57 322 838 8917 · Bogotá D.C., Colombia.",
      github: "Perfil de GitHub: https://github.com/ThomasEspinosa86"
    };

    const commandAliases = {
      ayuda: "help",
      "quien soy": "whoami",
      software: "skills",
      "soft skills": "soft",
      experiencia: "experience",
      proyectos: "proyectos",
      project: "proyectos",
      projects: "proyectos",
      educacion: "education",
      education: "education",
      contacto: "contact",
      github: "github",
      "github profile": "github",
      "perfil github": "github",
      perfil: "github",
      cv: "cv",
      limpiar: "clear"
    };

    function normalizeCommand(value) {
      return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .replace(/\s+/g, " ");
    }

    function appendLine(text, className) {
      const line = document.createElement("p");
      if (className) {
        line.className = className;
      }
      line.textContent = text;
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    }

    function appendProjectLink(label, url) {
      const line = document.createElement("p");
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      line.appendChild(link);
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    }

    function appendCV() {
      const title = document.createElement("p");
      title.textContent = "Hoja de vida - Thomas Leonardo Espinosa Castellanos";
      title.className = "terminal-command";
      output.appendChild(title);

      const panel = document.createElement("div");
      panel.className = "terminal-cv";

      const preview = document.createElement("iframe");
      preview.src = "CV-Thomas-Espinosa.pdf#toolbar=0&navpanes=0";
      preview.title = "Vista previa del CV";
      preview.className = "terminal-cv-preview";
      panel.appendChild(preview);

      const download = document.createElement("a");
      download.href = "CV-Thomas-Espinosa.pdf";
      download.download = "CV-Thomas-Espinosa.pdf";
      download.className = "btn btn-primary terminal-cv-download";
      download.textContent = "Descargar CV";
      panel.appendChild(download);

      output.appendChild(panel);
      output.scrollTop = output.scrollHeight;
    }

    input.addEventListener("keydown", function (event) {
      if (event.key !== "Enter") {
        return;
      }

      const rawCommand = input.value.trim();
      const command = commandAliases[normalizeCommand(rawCommand)] || normalizeCommand(rawCommand);
      input.value = "";

      if (!command) {
        return;
      }

      appendLine("thomas@portfolio:~$ " + rawCommand, "terminal-command");

      if (command === "clear") {
        output.replaceChildren();
        appendLine("Terminal limpia. Escribe help para ver los comandos.");
        return;
      }

      if (command === "proyectos" || command === "projects") {
        appendLine("Proyecto Spring Boot: aplicación web desarrollada en equipo para gestionar el cuidado y la alimentación de mascotas, con Java, Spring Boot, API REST, MySQL, Git/GitHub y Scrum.");
        appendProjectLink("Ver proyecto en GitHub", "https://github.com/JhoaniG/scmSpringBoot");
        return;
      }

      if (command === "github") {
        appendLine("Perfil de GitHub de Thomas Espinosa:");
        appendProjectLink("Abrir perfil de GitHub", "https://github.com/ThomasEspinosa86");
        return;
      }

      if (command === "cv") {
        appendCV();
        return;
      }

      appendLine(commands[command] || "Comando no reconocido. Escribe help para ver los comandos disponibles.");
    });
  }

  const canvas = document.getElementById("matrix");
  const context = canvas && canvas.getContext("2d");

  if (!canvas || !context) {
    return;
  }

  const characters = "0123456789";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const glyphSize = 18;
  let width = 0;
  let height = 0;
  let columns = [];
  let animationFrame = 0;
  let pixelRatio = 1;
  let lastFrame = 0;

  function getColumnSpeed() {
    return reducedMotion.matches
      ? 0.28 + Math.random() * 0.18
      : 0.35 + Math.random() * 0.4;
  }

  function resizeCanvas() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const columnCount = Math.ceil(width / glyphSize);
    columns = Array.from({ length: columnCount }, function () {
      return {
        position: Math.random() * (height / glyphSize),
        speed: getColumnSpeed()
      };
    });

    drawFrame();
    if (!document.hidden) {
      lastFrame = 0;
      animate();
    }
  }

  function drawFrame() {
    context.fillStyle = "rgba(3, 9, 7, 0.14)";
    context.fillRect(0, 0, width, height);
    context.font = "15px Consolas, monospace";

    columns.forEach(function (column, index) {
      const character = characters.charAt(Math.floor(Math.random() * characters.length));
      const x = index * glyphSize;
      const y = column.position * glyphSize;
      context.fillStyle = index % 5 === 0 ? "rgba(118, 255, 166, 0.95)" : "rgba(52, 218, 112, 0.68)";
      context.fillText(character, x, y);

      column.position += column.speed;
      if (column.position * glyphSize > height && Math.random() > 0.975) {
        column.position = -Math.random() * 8;
        column.speed = getColumnSpeed();
      }
    });
  }

  function animate(timestamp) {
    const frameInterval = reducedMotion.matches ? 80 : 45;
    if (timestamp - lastFrame >= frameInterval) {
      drawFrame();
      lastFrame = timestamp;
    }
    animationFrame = window.requestAnimationFrame(animate);
  }

  function stopAnimation() {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  window.addEventListener("resize", function () {
    stopAnimation();
    resizeCanvas();
  });

  document.addEventListener("visibilitychange", function () {
    stopAnimation();
    if (!document.hidden) {
      lastFrame = 0;
      animate();
    }
  });

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", function () {
      stopAnimation();
      resizeCanvas();
    });
  }

  resizeCanvas();
})();