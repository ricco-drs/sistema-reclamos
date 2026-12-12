// Campaña de E5 (docs/escenarios.md): 100 envíos de correo con Brevo caído, en el Compose de laboratorio.
// Cada envío es un POST /api/auth/send-code a un destinatario distinto (la ruta limita a 5 por correo),
// y el conteo de llamadas por proveedor sale del servidor falso (GET /eventos).
//
//   node pruebas/campana-e5.mjs <etiqueta>          100 envíos y conteo
//
// Las variables BREVO_MODO, EMAIL_TIMEOUT_MS y EMAIL_CB_ENABLED las fija quien levanta Compose;
// aquí solo se leen para anotarlas en el resultado.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const BASE = 'http://127.0.0.1:3005';
const PROYECTO = process.env.COMPOSE_PROJECT_NAME || 'tefiis-campanas';
const etiqueta = process.argv[2];
const SALIDA = path.join('..', 'docs', 'mediciones', 'campanas');
fs.mkdirSync(SALIDA, { recursive: true });

const compose = (...a) => execFileSync('docker', ['compose', '-p', PROYECTO, ...a], { encoding: 'utf8' }).trim();
const eventos = () => JSON.parse(compose('exec', '-T', 'api', 'node', '-e', "fetch('http://simuladores:8081/eventos').then(r=>r.text()).then(t=>process.stdout.write(t))"));

async function enviar(i, lote) {
  const email = `e5-${lote}-${String(i).padStart(3, '0')}@uni.pe`;
  const t0 = performance.now();
  const r = await fetch(`${BASE}/api/auth/send-code`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
  return { email, estado: r.status, ms: Math.round(performance.now() - t0) };
}

const lote = Date.now();
const respuestas = [];
const TOTAL = 100;
const CONCURRENCIA = 10;
for (let desde = 1; desde <= TOTAL; desde += CONCURRENCIA) {
  const tanda = Array.from({ length: CONCURRENCIA }, (_, k) => enviar(desde + k, lote));
  respuestas.push(...(await Promise.all(tanda)));
}
await new Promise((r) => setTimeout(r, 1500));
const destinos = new Set(respuestas.map((r) => r.email));
const intentos = eventos().correo.filter((i) => destinos.has(i.email));
const por = (proveedor) => intentos.filter((i) => i.proveedor === proveedor);
const resumen = {
  etiqueta, brevoModo: process.env.BREVO_MODO, timeoutMs: process.env.EMAIL_TIMEOUT_MS, circuito: process.env.EMAIL_CB_ENABLED,
  envios: respuestas.length, respuestas200: respuestas.filter((r) => r.estado === 200).length,
  estados: respuestas.reduce((a, r) => ({ ...a, [r.estado]: (a[r.estado] || 0) + 1 }), {}),
  intentosBrevo: por('brevo').length, intentosResend: por('resend').length, intentosMailjet: por('mailjet').length,
  resendAceptados: por('resend').filter((i) => i.resultado === 200).length,
  demoraMediaMs: Math.round(respuestas.reduce((a, r) => a + r.ms, 0) / respuestas.length),
  demoraMaximaMs: Math.max(...respuestas.map((r) => r.ms)),
};
fs.writeFileSync(path.join(SALIDA, `e5-${etiqueta}-resultado.json`), `${JSON.stringify(resumen, null, 2)}\n`);
console.log(JSON.stringify(resumen));
