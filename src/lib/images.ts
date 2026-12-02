import aloe from "../assets/aloe.jpg.asset.json";
import hero from "../assets/hero.jpg.asset.json";
import neem from "../assets/neem.jpg.asset.json";
import amla from "../assets/amla.jpg.asset.json";
import turmeric from "../assets/turmeric.jpg.asset.json";
import skinpack from "../assets/skinpack.jpg.asset.json";
import tulsi from "../assets/tulsi.jpg.asset.json";
import about from "../assets/about.jpg.asset.json";
import lifestyle from "../assets/lifestyle.jpg.asset.json";
import haircare from "../assets/haircare.jpg.asset.json";
import remedies from "../assets/remedies.jpg.asset.json";
import ingredients from "../assets/ingredients.jpg.asset.json";
import tea from "../assets/tea.jpg.asset.json";
import skincare from "../assets/skincare.jpg.asset.json";
import spices from "../assets/spices.jpg.asset.json";

export const IMG = {
  aloe: aloe.url,
  hero: hero.url,
  neem: neem.url,
  amla: amla.url,
  turmeric: turmeric.url,
  skinpack: skinpack.url,
  tulsi: tulsi.url,
  about: about.url,
  lifestyle: lifestyle.url,
  haircare: haircare.url,
  remedies: remedies.url,
  ingredients: ingredients.url,
  tea: tea.url,
  skincare: skincare.url,
  spices: spices.url,
};

export const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#e9eee3"/><path d="M200 90c-40 30-50 80-20 120 30-10 60-60 20-120z" fill="#a9c5a0"/><path d="M200 210V120" stroke="#367a59" stroke-width="4"/></svg>',
  );
