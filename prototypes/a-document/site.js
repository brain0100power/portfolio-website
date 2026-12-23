// Shows the name in the header once the large name has scrolled away.
const bigName = document.querySelector(".who h1");
const head = document.querySelector(".head");
if (bigName && "IntersectionObserver" in window) {
  new IntersectionObserver(
    ([entry]) => head.classList.toggle("at-top", entry.isIntersecting),
    { rootMargin: `-${head.offsetHeight}px 0px 0px` }
  ).observe(bigName);
}

// Prototype only: ?photo shows the version with a photo.
if (new URLSearchParams(location.search).has("photo")) {
  document.querySelector(".photo")?.removeAttribute("hidden");
}
