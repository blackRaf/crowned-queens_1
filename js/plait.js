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
    out += `<g transform="${flip}"><g class="lobe" style="--i:${i + 1}"><path d="${lobe}" fill="${tones[((i % 3) + 3) % 3]}"/>` +
           `<path d="M${w * .12} ${w * .16}Q${w * .26} ${w * .56} ${w * .54} ${w * .78}" fill="none" stroke="#fcecea" stroke-opacity=".35" stroke-width="${Math.max(1, w * .03)}"/></g></g>`;
  }
  return out;
};

/* A hanging braid: the plait, a marigold tie and a bead. */
window.hangingBraid = function (w, h, tones) {
  const end = h - w * 1.7, id = "cut" + Math.random().toString(36).slice(2);
  return `<svg class="weave" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<clipPath id="${id}"><rect width="${w}" height="${end}"/></clipPath>` +
    `<g clip-path="url(#${id})">${window.plait(w, end - w, tones)}</g>` +
    `<g class="bead"><rect x="${w * .22}" y="${end - w * .1}" width="${w * .56}" height="${w * .34}" rx="${w * .12}" fill="#f6a64b"/>` +
    `<path d="M${w * .3} ${end + w * .2}L${w * .12} ${end + w * .85}Q${w * .5} ${end + w * .65} ${w * .88} ${end + w * .85}L${w * .7} ${end + w * .2}Z" fill="${tones[0]}"/>` +
    `<circle cx="${w / 2}" cy="${end + w * 1.15}" r="${w * .3}" fill="#f6a64b"/></g></svg>`;
};
