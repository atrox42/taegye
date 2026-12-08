"use client";

import { useLayoutEffect } from "react";

/** Designed gaps between the buy-column blocks. Desktop scales these together. */
const BLOCK_GAPS: { selector: string; base: number }[] = [
  { selector: ".pdp-buy > .pdp-color", base: 22 },
  { selector: ".pdp-buy > a.pdp-store", base: 27 },
  { selector: ".pdp-buy > .pdp-features", base: 28 },
  { selector: ".pdp-buy > .pdp-measure", base: 28 },
  { selector: ".pdp-buy > .pdp-acc-list", base: 22 },
];

/**
 * At >=1024px, scale the buy column's existing block gaps in proportion so the
 * closed accordion's bottom border meets the product image. A shorter column
 * grows those gaps; a longer one tightens them by the same ratio when that
 * still leaves a real gap. Opening a panel keeps the closed gaps and extends
 * the column past the image.
 */
export function PdpColumnBalance() {
  useLayoutEffect(() => {
    const photo = document.querySelector<HTMLElement>(".pdp-gallery .pdp-stage");
    const buy = document.querySelector<HTMLElement>(".pdp-buy");
    if (!photo || !buy) return;

    const desktop = window.matchMedia("(min-width: 1024px)");

    const blocks = () =>
      BLOCK_GAPS.flatMap(({ selector, base }) => {
        const el = document.querySelector<HTMLElement>(selector);
        return el ? [{ el, base }] : [];
      });

    const clearInline = () => {
      for (const { el } of blocks()) el.style.marginTop = "";
    };

    const apply = () => {
      if (!desktop.matches) {
        clearInline();
        return;
      }
      if (photo.getBoundingClientRect().height < 40) return;
      if (buy.querySelector('.pdp-spec-toggle[aria-expanded="true"]')) return;

      const last = buy.querySelector<HTMLElement>(".pdp-acc-list .pdp-acc-row:last-child");
      const nodes = blocks();
      if (!last || nodes.length === 0) return;

      const sumBase = nodes.reduce((total, node) => total + node.base, 0);
      const currents = nodes.map((node) => parseFloat(getComputedStyle(node.el).marginTop) || 0);
      const sumCurrent = currents.reduce((total, value) => total + value, 0);
      const extraNow = photo.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom;
      const extraAtBase = extraNow + (sumCurrent - sumBase);
      const targets = nodes.map((node) => node.base + (extraAtBase * node.base) / sumBase);
      const aligned = Math.abs(extraNow) <= 0.75 && targets.every((target, index) => Math.abs(target - currents[index]) <= 0.6);

      if (aligned) return;
      if (targets.some((target) => target < 8)) {
        clearInline();
        return;
      }

      nodes.forEach((node, index) => {
        node.el.style.marginTop = `${targets[index].toFixed(3)}px`;
      });
    };

    apply();
    const onResize = () => apply();
    const photoObserver = new ResizeObserver(onResize);
    photoObserver.observe(photo);
    const expanded = new MutationObserver(onResize);
    expanded.observe(buy, { subtree: true, attributes: true, attributeFilter: ["aria-expanded"] });
    desktop.addEventListener("change", onResize);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize).catch(() => {});

    return () => {
      photoObserver.disconnect();
      expanded.disconnect();
      desktop.removeEventListener("change", onResize);
      window.removeEventListener("resize", onResize);
      clearInline();
    };
  }, []);

  return null;
}
