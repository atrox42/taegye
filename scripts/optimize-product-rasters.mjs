#!/usr/bin/env node
/**
 * Pre-generate alpha-preserving AVIF/WebP for catalog product PNGs.
 * Original PNGs stay as fallbacks for Force Dark / older browsers.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = path.resolve(import.meta.dirname, "..");
const PRODUCTS = path.join(ROOT, "public/products");

const FILES = [
  "wall212-hollow.png",
  "wall212-hollow-planted.png",
  "wall212-odd.png",
  "wall212-odd-planted.png",
  "wall212-void.png",
  "wall212-void-planted.png",
  "wall212-bug.png",
  "wall212-bug-planted.png",
  "wall212-mist.png",
  "wall212-mist-planted.png",
  "mini-port-hollow.png",
  "mini-port-hollow-planted.png",
  "mini-port-purple.png",
  "mini-port-purple-planted.png",
  "mini-port-black.png",
  "mini-port-black-planted.png",
  "mini-port-white.png",
  "mini-port-white-planted.png",
  "one-port-purple.png",
  "one-port-purple-plant.png",
  "one-port-black.png",
  "one-port-black-plant.png",
  "one-port-white.png",
  "one-port-white-plant.png",
  "one-port-white-mobile.png",
  "one-port-white-plant-mobile.png",
  "cascade-silver.png",
  "cascade-black.png",
  "drain-tower-80.png",
  "drain-tower-40.png",
  "drain-tower-20.png",
];

async function encode(input, output) {
  const pipeline = sharp(input).ensureAlpha();
  if (output.endsWith(".webp")) {
    await pipeline.webp({ quality: 86, alphaQuality: 100, effort: 5 }).toFile(output);
  } else {
    await pipeline.avif({ quality: 62, effort: 4 }).toFile(output);
  }
}

async function assertAlpha(file) {
  const meta = await sharp(file).metadata();
  if (!meta.hasAlpha) {
    throw new Error(`${path.basename(file)} lost alpha`);
  }
}

const report = [];
for (const name of FILES) {
  const input = path.join(PRODUCTS, name);
  if (!fs.existsSync(input)) throw new Error(`missing ${name}`);
  const stem = name.replace(/\.png$/i, "");
  const fullWebp = path.join(PRODUCTS, `${stem}.webp`);
  const fullAvif = path.join(PRODUCTS, `${stem}.avif`);
  await encode(input, fullWebp);
  await encode(input, fullAvif);
  await assertAlpha(fullWebp);
  await assertAlpha(fullAvif);
  report.push({
    name,
    png: fs.statSync(input).size,
    webp: fs.statSync(fullWebp).size,
    avif: fs.statSync(fullAvif).size,
  });
  console.log(`${name}: png=${fs.statSync(input).size} webp=${fs.statSync(fullWebp).size} avif=${fs.statSync(fullAvif).size}`);
}

const totals = report.reduce(
  (acc, row) => {
    acc.png += row.png;
    acc.webp += row.webp;
    acc.avif += row.avif;
    return acc;
  },
  { png: 0, webp: 0, avif: 0 },
);
console.log("totals", totals);
