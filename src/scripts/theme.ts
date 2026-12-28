/** The "Dark mode" button. The stored choice is already applied by the inline script in the head. */
type Theme = 'light' | 'dark';

const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('.theme');
const system = window.matchMedia('(prefers-color-scheme: dark)');
const metas = [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')];

const systemTheme = (): Theme => (system.matches ? 'dark' : 'light');
const chosenTheme = (): Theme | undefined => root.dataset.theme as Theme | undefined;

function storedTheme(): Theme | undefined {
  try {
    const value = localStorage.getItem('theme');
    return value === 'light' || value === 'dark' ? value : undefined;
  } catch {
    return chosenTheme();
  }
}

function apply(theme: Theme | undefined): void {
  if (theme) root.dataset.theme = theme;
  else delete root.dataset.theme;
  for (const meta of metas) {
    // Each tag keeps the colour of its own scheme for the case that nothing is chosen.
    meta.content =
      (theme === 'dark' ? meta.dataset.dark : theme === 'light' ? meta.dataset.light : meta.dataset.own) ?? '';
  }
  button?.setAttribute('aria-pressed', String((theme ?? systemTheme()) === 'dark'));
}

button?.addEventListener('click', () => {
  const next: Theme = (chosenTheme() ?? systemTheme()) === 'dark' ? 'light' : 'dark';
  // What the system says anyway is not stored, so the site follows the system again.
  const choice = next === systemTheme() ? undefined : next;
  try {
    if (choice) localStorage.setItem('theme', choice);
    else localStorage.removeItem('theme');
  } catch {
    // Storage is blocked: the choice holds for this page only.
  }
  apply(choice);
});

system.addEventListener('change', () => apply(chosenTheme()));
// A page restored by the back button, or open in another tab, takes over a newer choice.
window.addEventListener('pageshow', (event) => {
  if (event.persisted) apply(storedTheme());
});
window.addEventListener('storage', (event) => {
  if (event.key === 'theme') apply(storedTheme());
});

apply(chosenTheme());
