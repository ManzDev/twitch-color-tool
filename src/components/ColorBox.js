import chroma from "chroma-js";
import { getRandomAnimation } from "@/modules/getRandomAnimation.js";
import { getRandomHexColor } from "@/modules/getRandomHexColor.js";
import { Color } from "@/modules/Color.js";

class ColorBox extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  static get styles() {
    return /* css */`
      :host {
        --size: 200px;
        --color: black;
      }

      .container {
        display: grid;
        place-items: center;
        color: var(--text-color, #fff);
        font-family: "Victor Mono", monospace;
        font-size: 1.5rem;
        font-weight: bold;
        width: var(--size);
        height: var(--size);
        background: var(--color);
        border-radius: 5px;
        border: 4px solid white;
        box-shadow:
          -3px -3px 15px #0005 inset,
          3px 3px 4px #0008;
        user-select: none;
      }
    `;
  }

  connectedCallback() {
    const defaultColor = getRandomHexColor();
    const color = this.getAttribute("color") || defaultColor;
    const isValidColor = chroma.valid(color);
    this.color = isValidColor ? color : defaultColor;
    this.render();
    this.showAnimation();
    this.update();
    this.addEventListener("mousemove", (ev) => this.onMouseMove(ev));
  }

  onMouseMove(ev) {
    const size = Number.parseInt(getComputedStyle(this).width);
    const { offsetX, offsetY } = ev;
    const x = ~~((Math.max(0, offsetX) * 100) / size);
    const y = ~~((Math.max(0, offsetY) * 100) / size);
  }

  showAnimation() {
    const { keyframes, options } = getRandomAnimation();
    this.animate(keyframes, options);
  }

  setText(str) {
    const container = this.shadowRoot.querySelector(".container");
    const isValidContrast = chroma.contrast("#ffffff", str) > 4.5;
    container.textContent = chroma(str).hex();
    this.style.setProperty("--text-color", isValidContrast ? "white" : "black");
  }

  update() {
    this.setText(this.color);
    this.style.setProperty("--color", this.color);
  }

  render() {
    this.shadowRoot.innerHTML = /* html */`
    <style>${ColorBox.styles}</style>
    <div class="container off">
    </div>`;
  }
}

customElements.define("color-box", ColorBox);
