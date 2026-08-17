import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("design-system-output/_gen-out");
const rows = JSON.parse(fs.readFileSync(path.join(OUT, "catalog.json"), "utf8"));
const groups = JSON.parse(fs.readFileSync(path.join(OUT, "groups.json"), "utf8"));

const CATEGORY_LABEL = {
  visualization: "Visualization (charts)",
  ui: "UI / feedback / overlay / navigation",
  input: "Input / forms",
};

function statusBadge(r) {
  if (r.status === "adapted") return "`adapted`";
  if (r.blockedDependency) return "`observed` (blocked)";
  return "`observed`";
}

// ---------- ds/components/index.md ----------
let idx = `# Component index — 49 groups / 307 variants

Fonte de verdade local: \`src/components/shadcn-dashboard-library/variants/\` (307 arquivos \`.tsx\`, snapshot literal do registry oficial [shadcndashboard.dev](https://shadcndashboard.dev/components)), cruzado com \`registry.ts\`, \`design-system-output/external-demo-harvest/component-registry.json\`, \`DEPENDENCY-MATRIX.md\`, \`COMPONENT-LICENSE-INVENTORY.md\` e \`COLLECTION-STATUS.md\`.

Contagem verificada nesta atualização: **307/307 variantes**, 49/49 componentes, 300 Free + 7 Pro, 30 \`adapted\`, 15 \`observed\`-bloqueado por dependência ausente, 262 \`observed\` prontas para promoção sob demanda.

Status possíveis (regra do brief):

- \`observed\` — coletado diretamente do registry oficial, arquivo preservado sem alteração em \`variants/\`.
- \`adapted\` — promovido e validado em \`src/components/shadcn-dashboard-library/adapted/\`, registrado em \`registry.ts\` → \`adaptedVariantIds\`.
- \`observed\` (blocked) — coletado, mas o registry resolve um import de primitive/dependência que não existe no projeto ainda (ver [DEPENDENCY-MATRIX.md](../../design-system-output/external-demo-harvest/DEPENDENCY-MATRIX.md)); nunca reclassificado como \`adapted\` até a dependência ser instalada e o componente validado.

Nenhuma variante está marcada \`recommended\`: as 307 são coleta observada; \`recommended\` ficaria reservado para composições que este projeto vier a propor sem existir no registry oficial (ver [../patterns/](../patterns/) para essas composições, que citam explicitamente quais variantes-fonte usam).

## Grupos por categoria

| Categoria | Grupos | Variantes | Doc |
|---|---:|---:|---|
`;

const catOrder = ["visualization", "ui", "input"];
const catCounts = {};
for (const r of rows) {
  catCounts[r.category] ??= { comps: new Set(), n: 0 };
  catCounts[r.category].comps.add(r.component);
  catCounts[r.category].n++;
}
const catFile = { visualization: "visualization.md", ui: "ui-overlay-feedback.md", input: "input-forms.md" };
for (const c of catOrder) {
  idx += `| ${CATEGORY_LABEL[c]} | ${catCounts[c].comps.size} | ${catCounts[c].n} | [${catFile[c]}](./${catFile[c]}) |\n`;
}
idx += `| **Total** | **49** | **307** | |\n\n`;

idx += `## Todos os 49 grupos\n\n| # | Componente | Slug | Categoria | Variantes | Free | Pro | Adaptadas | Bloqueadas | URL oficial |\n|---:|---|---|---|---:|---:|---:|---:|---:|---|\n`;

let i = 1;
for (const [slug, g] of Object.entries(groups)) {
  const items = g.items;
  const free = items.filter(x => x.license === "Free").length;
  const pro = items.filter(x => x.license === "Pro").length;
  const adapted = items.filter(x => x.status === "adapted").length;
  const blocked = items.filter(x => x.blockedDependency).length;
  const name = slug.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
  idx += `| ${i} | ${name} | \`${slug}\` | ${g.category} | ${items.length} | ${free} | ${pro} | ${adapted} | ${blocked} | [${slug}](https://shadcndashboard.dev/components/${slug}) |\n`;
  i++;
}

idx += `\n## Detalhamento completo (todas as 307 variantes)\n\nCada variante individual, com id, licença, status e dependência (quando bloqueada), está documentada de forma agrupada por categoria — sem perder o id oficial de nenhuma:\n\n- [visualization.md](./visualization.md) — 6 componentes, 34 variantes (Area/Bar/Line/Pie/Radar/Radial Chart).\n- [ui-overlay-feedback.md](./ui-overlay-feedback.md) — 27 componentes, ${catCounts.ui.n} variantes.\n- [input-forms.md](./input-forms.md) — 16 componentes, ${catCounts.input.n} variantes.\n\nDocumentação individual mais profunda (anatomia, tokens, a11y) dos 30 componentes já promovidos: [primitives.md](./primitives.md), [data-display.md](./data-display.md), [animated-input.md](./animated-input.md).\n`;

fs.writeFileSync("out-index.md", idx);

// ---------- category files ----------
function catFileContent(cat, label) {
  let out = `# ${label} — variant catalog\n\nTodas as variantes desta categoria, com id oficial, licença, status e URL. Snapshot em \`src/components/shadcn-dashboard-library/variants/<slug>/<id>.tsx\`.\n\n`;
  const compsInCat = Object.entries(groups).filter(([, g]) => g.category === cat);
  for (const [slug, g] of compsInCat) {
    const name = slug.split("-").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
    out += `## ${name} (\`${slug}\`)\n\n${g.items.length} variantes · [página oficial](https://shadcndashboard.dev/components/${slug})\n\n`;
    out += `| ID | Nome | Licença | Status | Dependência ausente |\n|---|---|---|---|---|\n`;
    for (const r of g.items) {
      out += `| \`${r.id}\` | ${r.name} | ${r.license} | ${statusBadge(r)} | ${r.blockedDependency ? r.blockedDependency : "—"} |\n`;
    }
    out += `\n`;
  }
  return out;
}

fs.writeFileSync("out-visualization.md", catFileContent("visualization", CATEGORY_LABEL.visualization));
fs.writeFileSync("out-ui.md", catFileContent("ui", CATEGORY_LABEL.ui));
fs.writeFileSync("out-input.md", catFileContent("input", CATEGORY_LABEL.input));

console.log("done");
for (const f of ["out-index.md","out-visualization.md","out-ui.md","out-input.md"]) {
  console.log(f, fs.statSync(f).size, "bytes");
}
