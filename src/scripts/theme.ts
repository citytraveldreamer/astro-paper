const LIGHT = "light";
const WARM_PAPER_BG = "#F5F3EE";

function enforceLightTheme(): void {
  const root = document.firstElementChild;
  root?.setAttribute("data-theme", LIGHT);
  root?.classList.remove("dark");

  document
    .querySelector("meta[name='theme-color']")
    ?.setAttribute("content", WARM_PAPER_BG);
}

enforceLightTheme();

document.addEventListener("astro:after-swap", enforceLightTheme);
