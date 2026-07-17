import chroma from "chroma-js";

export const getRandomHexColor = () => chroma.random().hex();
