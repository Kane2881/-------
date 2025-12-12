const themeSelect = document.querySelector("#theme");

function updateTheme(selectedTheme) {
  if (selectedTheme === "💻") {
    document.documentElement.style.removeProperty("--theme");
  } else {
    document.documentElement.style.setProperty("--theme", selectedTheme);
  }
}

themeSelect.addEventListener("change", (e) => {
  const selectedTheme = e.target.value;

  if (!document.startViewTransition) {
    updateTheme(selectedTheme);
    return;
  }

  document.startViewTransition(() => {
    updateTheme(selectedTheme);
  });
});
