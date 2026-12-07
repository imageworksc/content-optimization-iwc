/* Website Content Writing Services · ImageWorks Creative
   Only the behaviour that needs a script: scroll reveals, the process steps
   lighting up, and keeping an opened accordion item in view. The process
   steps and the FAQ are native <details>. The script never sets a style; it
   only adds classes the stylesheet already describes. */
'use strict';

(() => {
  const main = document.getElementById('co-main');
  if (!main) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ANCHOR_OFFSET = 24;

  // Accordions (process steps and FAQ), as on Custom Web Design: the items
  // share a name, so opening one closes another and the page can shift under
  // the reader. After an item settles, bring it back into view if it ended up
  // above the top edge or past the fold. Only an open the reader asked for is
  // followed.
  for (const item of main.querySelectorAll('[data-accordion] details')) {
    let asked = false;
    item.querySelector('summary')?.addEventListener('click', () => { asked = true; });

    item.addEventListener('toggle', () => {
      if (!item.open || !asked) return;
      asked = false;

      const settle = () => {
        const box = item.getBoundingClientRect();
        const hiddenAbove = box.top < ANCHOR_OFFSET;
        const hiddenBelow = box.bottom > window.innerHeight &&
                            box.height < window.innerHeight - ANCHOR_OFFSET;
        if (!hiddenAbove && !hiddenBelow) return;
        window.scrollTo({
          top: box.top + window.scrollY - ANCHOR_OFFSET,
          behavior: reduced.matches ? 'auto' : 'smooth',
        });
      };

      // wait out the height transition before measuring
      if (reduced.matches) settle();
      else window.setTimeout(settle, 380);
    });
  }

  // Without IntersectionObserver nothing is hidden: the .co-js hooks in the
  // stylesheet only apply once this class is on.
  if (!('IntersectionObserver' in window)) return;
  main.classList.add('co-js');

  // Sections lift in once, the first time they are a little way on screen.
  const reveal = new IntersectionObserver((entries, obs) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      obs.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

  for (const el of main.querySelectorAll('.co-reveal')) reveal.observe(el);

  // Process: a step's number turns navy as the step reaches the middle of the
  // screen, and stays on, so the line fills in as the visitor reads down it.
  const steps = main.querySelectorAll('#co-line > li');
  const lineObs = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add('is-on');
    }
  }, { rootMargin: '0px 0px -45% 0px', threshold: 0 });

  for (const step of steps) lineObs.observe(step);
})();
