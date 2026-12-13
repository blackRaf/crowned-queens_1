/* Draws a three-strand braid as overlapping, alternating segments. */
window.plait = function (width, length, tones) {
  const w = width, step = w * 0.46;
  const count = Math.ceil(length / step) + 3;
  // One segment: a plump strand crossing from the outer edge down into the middle.
  const lobe = `M0 0 C${w * .02} ${w * .34} ${w * .22} ${w * .72} ${w * .6} ${w * .92}` +
               ` C${w * .7} ${w * .5} ${w * .46} ${w * .1} 0 0Z`;
  let out = "";
  for (let i = -1; i < count; i++) {
    const flip = i % 2 ? `translate(${w} ${i * step}) scale(-1 1)` : `translate(0 ${i * step})`;
    out += `<g transform="${flip}"><path d="${lobe}" fill="${tones[((i % 3) + 3) % 3]}"/>` +
           `<path d="M${w * .12} ${w * .16}Q${w * .26} ${w * .56} ${w * .54} ${w * .78}" fill="none" stroke="#fcecea" stroke-opacity=".35" stroke-width="${Math.max(1, w * .03)}"/></g>`;
  }
  return out;
};
