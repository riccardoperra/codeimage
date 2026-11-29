type FilmMode = 'timeline' | 'observer' | 'still';

function chooseMode(film: HTMLElement) {
  let mode: FilmMode = 'observer';
  if (
    CSS.supports('animation-timeline: view()') &&
    CSS.supports('timeline-scope: --a')
  )
    mode = 'timeline';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) mode = 'still';
  film.dataset.mode = mode;
}

function bootFilm(film: HTMLElement) {
  const screen = film.querySelector<HTMLElement>('[data-screen]');
  if (!screen) return;
  if (film.dataset.mode === 'still') {
    const parts = screen.querySelectorAll('[data-still-part]');
    for (const slot of film.querySelectorAll('[data-still-slot]')) {
      for (const part of parts) slot.append(part.cloneNode(true));
    }
    return;
  }
  if (film.dataset.mode !== 'observer') return;
  const catchUpMs = 1500;
  const animations = screen.getAnimations({subtree: true});
  const beats = [...film.querySelectorAll<HTMLElement>('[data-end]')];
  const ends = beats.map(beat => Number(beat.dataset.end));
  const passed = new Set<Element>();
  let target = 0;
  let rate = 0;
  let frame = 0;
  let first = true;
  const clock = () => Number(animations[0]?.currentTime ?? 0);
  const settle = () => {
    rate = 0;
    for (const animation of animations) {
      animation.pause();
      animation.playbackRate = 1;
      animation.currentTime = target;
    }
  };
  const watch = () => {
    frame = 0;
    const now = clock();
    if (rate > 0 ? now >= target : now <= target) settle();
    else frame = requestAnimationFrame(watch);
  };
  const goTo = (ms: number, jump: boolean) => {
    target = ms;
    const now = clock();
    if (jump || now === target) {
      cancelAnimationFrame(frame);
      frame = 0;
      settle();
      return;
    }
    const next =
      Math.sign(target - now) * Math.max(1, Math.abs(target - now) / catchUpMs);
    if (next !== rate) {
      const starting = rate === 0;
      rate = next;
      for (const animation of animations) {
        animation.playbackRate = next;
        if (starting) animation.play();
      }
    }
    if (!frame) frame = requestAnimationFrame(watch);
  };
  const observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) passed.add(entry.target);
        else passed.delete(entry.target);
      }
      let count = 0;
      while (count < beats.length && passed.has(beats[count])) count++;
      goTo(count ? ends[count - 1] : 0, first);
      first = false;
    },
    {rootMargin: '100000px 0px 0px 0px'},
  );
  for (const beat of beats) observer.observe(beat);
}

export const filmScripts = {mode: chooseMode, boot: bootFilm};

export function inlineScript(run: (film: HTMLElement) => void) {
  return `(${run.toString()})(document.currentScript.parentElement)`;
}
