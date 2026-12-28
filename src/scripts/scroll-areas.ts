/** A formula, table or piece of code that is wider than its area can be reached with the keyboard, and only then. */
const areas = document.querySelectorAll<HTMLElement>('.scroll, .prose pre');

function update(area: HTMLElement): void {
  if (area.scrollWidth > area.clientWidth + 1) {
    area.tabIndex = 0;
    area.setAttribute('role', 'group');
    area.setAttribute('aria-label', area.dataset.label ?? 'Code, scrolls sideways');
  } else {
    // Removing the attribute is not enough: some browsers make scroll areas focusable themselves.
    area.removeAttribute('tabindex');
    area.removeAttribute('role');
    area.removeAttribute('aria-label');
  }
}

const observer = new ResizeObserver((entries) => {
  for (const entry of entries) update(entry.target as HTMLElement);
});
for (const area of areas) observer.observe(area);
document.fonts.ready.then(() => areas.forEach(update));
