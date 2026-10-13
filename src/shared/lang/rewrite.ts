// Language switch: the text on screen writes itself again, block by block,
// with the motion of a written letter (written.css).

const GAP = 30; // ms between two blocks, in reading order
const RISE = "cubic-bezier(0.33, 1, 0.68, 1)";

// Each element on screen that holds text of its own, with that text, read before the switch.
// The page's top already writes its letters again, so it is left out.
export function textsOnScreen(): Map<HTMLElement, string> {
  const texts = new Map<HTMLElement, string>();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    const element = node.parentElement;
    if (
      element === null ||
      node.textContent?.trim() === "" ||
      texts.has(element) ||
      element.closest("[data-hero]") !== null
    ) {
      continue;
    }
    const box = element.getBoundingClientRect();
    if (box.height > 0 && box.bottom > 0 && box.top < window.innerHeight) {
      texts.set(element, element.textContent ?? "");
    }
  }
  return texts;
}

// Only what the switch changed: a name that reads the same in both languages stays still.
// Styles only, never the text: React keeps the DOM it rendered.
export function rewrite(before: Map<HTMLElement, string>) {
  let index = 0;
  before.forEach((text, element) => {
    if (!element.isConnected || element.textContent === text) {
      return;
    }
    element.animate(
      [
        { opacity: 0, transform: "translateY(0.35em)", filter: "blur(2px)" },
        { opacity: 1, transform: "none", filter: "none" },
      ],
      { duration: 220, delay: index++ * GAP, easing: RISE, fill: "backwards" },
    );
  });
}
