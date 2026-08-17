import fs from 'node:fs';

const catalog = JSON.parse(fs.readFileSync('design-system-output/_gen-out/catalog-enriched.json', 'utf8'));

const catOrder = [];
const byCat = {};
for (const c of catalog) {
  if (!byCat[c.category]) { byCat[c.category] = []; catOrder.push(c.category); }
  byCat[c.category].push(c);
}

const catLabel = { visualization: 'Visualization (Charts)', ui: 'UI', input: 'Input' };

let md = '';
md += '# Components Index\n\n';
md += 'Catálogo completo, gerado a partir de `design-system-output/_gen-out/catalog.json` (fonte: `design-system-output/external-demo-harvest/component-registry.json` + arquivos reais em `src/components/shadcn-dashboard-library/variants/`).\n\n';
md += 'Total: **307 IDs** — **300 Free** / **7 Pro** — 49 grupos de componentes em 3 categorias (visualization, ui, input).\n\n';
md += 'Status: `observed` (coletado diretamente do snapshot oficial, não reescrito), `adapted` (promovido e validado em `src/components/shadcn-dashboard-library/adapted/`, ver `registry.ts`). Nenhum item aqui é `recommended` — todos vêm de arquivo real.\n\n';

for (const cat of catOrder) {
  const items = byCat[cat];
  const free = items.filter((i) => i.license === 'Free').length;
  const pro = items.filter((i) => i.license === 'Pro').length;
  md += `## ${catLabel[cat] || cat}\n\n${items.length} variantes (${free} Free / ${pro} Pro)\n\n`;
  md += '| ID | Nome | Componente | Licença | Status | Dependências | Bloqueios | URL oficial |\n';
  md += '|---|---|---|---|---|---|---|---|\n';
  for (const it of items) {
    const deps = it.deps.filter((d) => d !== 'react').join(', ') || '—';
    const blocked = (it.blockedDependency ? it.blockedDependency + '; ' : '') + (it.blocked && it.blocked.length ? it.blocked.join(', ') : '');
    md += `| \`${it.id}\` | ${it.name} | ${it.component} | ${it.license} | ${it.status} | ${deps} | ${blocked || '—'} | ${it.sourceUrl} |\n`;
  }
  md += '\n';
}

fs.writeFileSync('design-system-output/_gen-out/components-index.md', md);
console.log('bytes', Buffer.byteLength(md));
