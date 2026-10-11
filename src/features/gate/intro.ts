// The gate's intro: the slits light up one after another, the name tightens,
// then the sentence and the door labels appear. About 3 s.
// Returns every animation it starts, so the gate can pause, skip or cancel them all.

const RISE = "cubic-bezier(.2,.8,.2,1)";
// Slow start, fast middle, soft landing: the light climbs rather than pops.
const CLIMB = "cubic-bezier(0.87, 0, 0.13, 1)";
const DOOR_STEP = 450; // ms between two doors lighting up: each one is seen on its own

export function playIntro(gate: HTMLElement): Animation[] {
  const animations: Animation[] = [];
  // Backwards only: the start state holds through delays and the pause, then CSS takes over again.
  const fill = "backwards";

  gate.querySelectorAll<HTMLElement>(".gate-door").forEach((door, index) => {
    const start = 500 + index * DOOR_STEP;
    const slit = door.querySelector<HTMLElement>(".gate-slit");
    if (slit !== null) {
      // The light climbs from the floor; its height, not a scale, so the glow keeps its shape.
      animations.push(
        slit.animate([{ height: "0%" }, { height: "100%" }], {
          duration: 700,
          delay: start,
          easing: CLIMB,
          fill,
        }),
      );
      // Then a quick flicker, like a tube starting: offsets are the board's 50, 100 and 160 ms out of 260.
      animations.push(
        slit.animate(
          [
            { opacity: 1 },
            { opacity: 0.2, offset: 0.19 },
            { opacity: 1, offset: 0.38 },
            { opacity: 0.5, offset: 0.62 },
            { opacity: 1 },
          ],
          { duration: 260, delay: start + 700, fill },
        ),
      );
    }
    // The floor light appears and opens out under its slit.
    door.querySelectorAll<HTMLElement>(".gate-fan").forEach((fan) => {
      animations.push(
        fan.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 500,
          delay: start + 750,
          fill,
        }),
      );
    });
    animations.push(
      door.animate([{ "--spread": 0 }, { "--spread": 0.4 }], {
        duration: 800,
        delay: start + 750,
        easing: "cubic-bezier(0.33, 1, 0.68, 1)",
        fill,
      }),
    );
    door.querySelectorAll<HTMLElement>(".gate-jamb").forEach((jamb) => {
      animations.push(
        jamb.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 800,
          delay: start + 800,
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
