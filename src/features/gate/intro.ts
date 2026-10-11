// The gate's intro: the slits light up one after another, the name tightens,
// then the sentence and the door labels appear. About 3 s.
// Returns every animation it starts, so the gate can pause, skip or cancel them all.

const RISE = "cubic-bezier(.2,.8,.2,1)";
const DOOR_STEP = 250; // ms between two doors lighting up

export function playIntro(gate: HTMLElement): Animation[] {
  const animations: Animation[] = [];
  // Backwards only: the start state holds through delays and the pause, then CSS takes over again.
  const fill = "backwards";

  gate.querySelectorAll<HTMLElement>(".gate-door").forEach((door, index) => {
    const start = 200 + index * DOOR_STEP;
    const slit = door.querySelector<HTMLElement>(".gate-slit");
    if (slit !== null) {
      animations.push(
        slit.animate(
          [
            { height: "0%", opacity: 0 },
            // A short flicker once the light has risen, like a tube starting.
            { height: "100%", opacity: 0.6, offset: 0.6 },
            { opacity: 1, offset: 0.7 },
            { opacity: 0.5, offset: 0.8 },
            { height: "100%", opacity: 1 },
          ],
          { duration: 900, delay: start, easing: RISE, fill },
        ),
      );
    }
    // The frame and the floor light come once the slit is up.
    door
      .querySelectorAll<HTMLElement>(".gate-jamb, .gate-fan")
      .forEach((element) => {
        animations.push(
          element.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 600,
            delay: start + 700,
            easing: "ease-out",
            fill,
          }),
        );
      });
  });

  const name = gate.querySelector<HTMLElement>('[data-intro="name"]');
  if (name !== null) {
    animations.push(
      name.animate(
        [
          { letterSpacing: "0.5em", opacity: 0 },
          // tracking-tight, the name's spacing at rest.
          { letterSpacing: "-0.025em", opacity: 1 },
        ],
        { duration: 900, delay: 1300, easing: RISE, fill },
      ),
    );
  }

  gate
    .querySelectorAll<HTMLElement>('[data-intro="prompt"], .gate-label')
    .forEach((element, index) => {
      animations.push(
        element.animate(
          [
            { opacity: 0, translate: "0 8px" },
            { opacity: 1, translate: "0 0" },
          ],
          { duration: 600, delay: 2000 + index * 80, easing: RISE, fill },
        ),
      );
    });

  return animations;
}
