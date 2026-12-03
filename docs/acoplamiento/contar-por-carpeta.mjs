// Calcula Ca, Ce e I por carpeta a partir de la salida JSON de dependency-cruiser.
// Criterio de docs/acoplamiento/2026-10-17.md: un paquete es una carpeta y solo cuentan
// las dependencias entre carpetas del propio proyecto (sin npm ni módulos de Node).
//
// Uso: node docs/acoplamiento/contar-por-carpeta.mjs <salida.json>
import fs from 'node:fs';

const { modules } = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const carpeta = (ruta) => ruta.split('/').slice(0, -1).join('/') || '.';
const externo = (m) =>
  m.coreModule || m.couldNotResolve || (m.resolved ?? m.source).includes('node_modules') ||
  (m.dependencyTypes ?? []).some((t) => t.startsWith('npm'));

const usa = new Map();
const usadaPor = new Map();
const registrar = (c) => {
  if (!usa.has(c)) { usa.set(c, new Set()); usadaPor.set(c, new Set()); }
};

for (const m of modules) {
  if (m.coreModule || m.couldNotResolve || m.source.includes('node_modules') || m.dependencyTypes?.length) continue;
  const desde = carpeta(m.source);
  registrar(desde);
  for (const d of m.dependencies) {
    if (externo(d)) continue;
    const hacia = carpeta(d.resolved);
    registrar(hacia);
    if (hacia !== desde) { usa.get(desde).add(hacia); usadaPor.get(hacia).add(desde); }
  }
}

console.log('| Paquete | Ca | Ce | I |\n|---|---:|---:|---:|');
for (const c of [...usa.keys()].sort()) {
  const ca = usadaPor.get(c).size;
  const ce = usa.get(c).size;
  console.log(`| \`${c}\` | ${ca} | ${ce} | ${ca + ce ? (ce / (ca + ce)).toFixed(2) : '—'} |`);
}

// Ciclos entre carpetas: componentes fuertemente conexos (Tarjan).
let n = 0;
const indice = new Map();
const bajo = new Map();
const pila = [];
const visitar = (v) => {
  indice.set(v, n);
  bajo.set(v, n++);
  pila.push(v);
  for (const w of usa.get(v)) {
    if (!indice.has(w)) { visitar(w); bajo.set(v, Math.min(bajo.get(v), bajo.get(w))); }
    else if (pila.includes(w)) bajo.set(v, Math.min(bajo.get(v), indice.get(w)));
  }
  if (bajo.get(v) === indice.get(v)) {
    const ciclo = pila.splice(pila.indexOf(v));
    if (ciclo.length > 1) console.log(`\nCiclo entre carpetas: ${ciclo.join(', ')}`);
  }
};
for (const c of usa.keys()) if (!indice.has(c)) visitar(c);
