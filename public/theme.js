// Applies the saved or system theme before first paint, so dark mode does not
// flash white while the app loads. next-themes takes over once React mounts.
(function () {
  var saved;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {
    // Storage can be blocked; fall back to the system setting.
  }
  var dark =
    saved === "dark" ||
    (saved !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  if (dark) document.documentElement.classList.add("dark");
})();
