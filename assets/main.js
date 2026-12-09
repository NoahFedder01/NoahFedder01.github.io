// Shared header + footer so every page stays in sync.
(function () {
  const root = document.documentElement;
  const base = root.dataset.base || "./";
  const current = document.body.dataset.page;

  const links = [
    ["01", "Projects", "projects/"],
    ["02", "Experience", "experience/"],
    ["03", "About", "about/"],
  ];

  const header = document.querySelector("[data-header]");
  if (header) {
    header.innerHTML = `
      <div class="frame site-header__inner">
        <a class="brand" href="${base}"><span class="brand__mark">NF</span>Noah Fedder</a>
        <nav class="nav" id="nav" aria-label="Primary">
          ${links
            .map(
              ([n, label, href]) =>
                `<a href="${base}${href}"${current === label.toLowerCase() ? ' aria-current="page"' : ""}><span class="nav__num">${n}</span>${label}</a>`
            )
            .join("")}
          <button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle dark mode">◐</button>
        </nav>
        <button class="icon-btn menu-toggle" type="button" aria-expanded="false" aria-controls="nav" data-menu>Menu</button>
      </div>`;

    const nav = header.querySelector("#nav");
    const menu = header.querySelector("[data-menu]");
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "Close" : "Menu";
    });

    header.querySelector("[data-theme-toggle]").addEventListener("click", () => {
      const dark =
        root.dataset.theme === "dark" ||
        (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
      root.dataset.theme = dark ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    });
  }

  const footer = document.querySelector("[data-footer]");
  if (footer) {
    footer.innerHTML = `
      <div class="frame site-footer__inner">
        <span>© ${new Date().getFullYear()} Noah Fedder</span>
        <nav>
          <a href="https://github.com/NoahFedder01" target="_blank" rel="noreferrer">GitHub</a>
          <a href="${base}experience/">Résumé</a>
        </nav>
      </div>`;
  }

  // Fade-in on scroll
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-visible"), io.unobserve(e.target))),
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
