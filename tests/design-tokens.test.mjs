import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

function paletteChecks(css, themeCSS) {
  const values = Object.fromEntries([...css.matchAll(/--(palette-[\w-]+):\s*(#[0-9a-fA-F]{6});/g)].map((m)=>[m[1],m[2]]));
  const luminance = (hex) => {
    if (!hex) throw new Error("Missing palette token");
    const channels = hex.slice(1).match(/../g).map((x)=>parseInt(x,16)/255).map((x)=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);
    return 0.2126*channels[0]+0.7152*channels[1]+0.0722*channels[2];
  };
  const checks = [];
  const pair = (name, a, b, min) => {
    const x=luminance(values[a]), y=luminance(values[b]);
    checks.push({name, ratio:(Math.max(x,y)+0.05)/(Math.min(x,y)+0.05), min});
  };
  for (const theme of ["light","dark"]) {
    const n=(r)=>`palette-${theme}-${r}`;
    for (const bg of ["bg","surface","surface-raised"]) {
      for (const fg of ["text","text-secondary","text-muted","danger","success","warning"]) pair(`${theme}/${fg}/${bg}`,n(fg),n(bg),4.5);
      pair(`${theme}/border-control/${bg}`,n("border-control"),n(bg),3);
    }
    for (const p of ["paper","sage","rose","lavender","sky"]) {
      const a=(r)=>`palette-${theme}-${p}-${r}`;
      pair(`${theme}/${p}/on-accent`,a("on-accent"),a("accent"),4.5);
      pair(`${theme}/${p}/selection`,n("text"),a("accent-soft"),4.5);
      pair(`${theme}/${p}/ink/soft`,a("accent-ink"),a("accent-soft"),4.5);
      for (const bg of ["bg","surface","surface-raised"]) pair(`${theme}/${p}/ink/${bg}`,a("accent-ink"),n(bg),4.5);
      for (const role of ["accent","on-accent","accent-soft","accent-ink"]) {
        if(!themeCSS.includes(`--selected-${theme}-${role}: var(--${a(role)});`)) throw new Error(`Missing selection mapping: ${a(role)}`);
      }
    }
  }
  return checks;
}

const tokens = readFileSync(new URL("../src/shared/styles/tokens.css", import.meta.url), "utf8");
const themes = readFileSync(new URL("../src/shared/styles/themes.css", import.meta.url), "utf8");

for (const { name, ratio, min } of paletteChecks(tokens, themes)) {
  test(name, () => assert.ok(ratio >= min, `Contrast ${ratio.toFixed(2)} < ${min}`));
}
