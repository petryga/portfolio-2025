// Pairs with the html:not(.styled) rule in index.css: turns transitions on only
// after the stylesheet has been applied, however late it arrives.
export const enableTransitionsOnceStyled = () => {
  const root = document.documentElement;
  const check = () => {
    // --background is defined in index.css, so it is empty until that file applies.
    if (getComputedStyle(root).getPropertyValue("--background")) {
      requestAnimationFrame(() => root.classList.add("styled"));
    } else {
      requestAnimationFrame(check);
    }
  };
  check();
};
