import chroma from "chroma-js";

export class Color {
  color;

  constructor(hex = null) {
    this.color = hex;
  }

  hex() {
    return this.color;
  }

  rgb() {
    const [r, g, b, a] = chroma(this.color).rgba();

    const rr = ~~((r * 100) / 255);
    const gg = ~~((g * 100) / 255);
    const bb = ~~((b * 100) / 255);
    const aa = a * 100;

    const alpha = a === 1 ? "" : `/ ${aa}%`;

    return `rgb(${rr}% ${gg}% ${bb}% ${alpha})`;
  }

  hsl() {
    const [h, s, l, a] = chroma(this.color).hsl();

    const hh = h;
    const ss = s * 100;
    const ll = l * 100;
    const aa = a * 100;

    const alpha = a === 1 ? "" : `/ ${aa}%`;

    return `hsl(${hh}% ${ss}% ${ll}% ${alpha})`;
  }

  // TODO
  hwb() {
  }

  lab() {
    const [l, a, b] = chroma(this.color).lab();

    const ll = ~~l;
    const aa = ~~a;
    const bb = ~~b;
    const tt = chroma(this.color).alpha() * 100;

    const alpha = tt === 100 ? "" : `/ ${tt}%`;

    return `lab(${ll}% ${aa} ${bb} ${alpha})`;
  }

  oklab() {

  }
}
