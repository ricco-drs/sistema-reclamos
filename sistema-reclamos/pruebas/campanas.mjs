// Campañas de verificación de E1, E3 y E6 (docs/escenarios.md) contra el Docker Compose
// de laboratorio, nunca contra producción.
//
//   COMPOSE_PROJECT_NAME=tefiis-campanas docker compose -f compose.yaml -f carga/compose.yaml \
//     -f <campanas.compose.yaml> up --build --detach --wait
//   node pruebas/campanas.mjs e3 | e6 | e1
//
// Cada campaña escribe docs/mediciones/campanas/<e>-resultado.json con todos los casos.
// Las cuentas de admin salen del emulador oficial de Firebase Authentication (puerto 9099);
// los estudiantes, de JWT firmados con el JWT_SECRET de Compose (ver generar-tokens.js).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import jwt from 'jsonwebtoken';

const BASE = process.env.BASE || 'http://127.0.0.1:3005';
const AUTH = process.env.AUTH || 'http://127.0.0.1:9099';
const SECRETO = process.env.JWT_SECRET || 'tefiis-jwt-solo-laboratorio';
const PROYECTO = process.env.COMPOSE_PROJECT_NAME || 'tefiis-campanas';
const SALIDA = path.join('..', 'docs', 'mediciones', 'campanas');
fs.mkdirSync(SALIDA, { recursive: true });

// Las referencias de evidencia las arma el propio módulo de documentos.
process.env.SUPABASE_URL ||= 'http://rest:8080';
const { almacenamientoDeEvidencias } = await import('../backend/modulos/documentos/index.js');

const sesion = (email, opciones = {}) => jwt.sign({ email }, opciones.secreto || SECRETO, { expiresIn: opciones.expira ?? '24h' });
const vencido = (email) => jwt.sign({ email, exp: Math.floor(Date.now() / 1000) - 3600 }, SECRETO);

async function pedir(metodo, ruta, token, cuerpo) {
  const cabeceras = { 'Content-Type': 'application/json' };
  if (token) cabeceras.Authorization = `Bearer ${token}`;
  const r = await fetch(`${BASE}${ruta}`, { method: metodo, headers: cabeceras, body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo) });
  const texto = await r.text();
  let json = null;
  try { json = JSON.parse(texto); } catch { /* no es JSON */ }
  return { estado: r.status, texto, json };
}

async function tokenAdmin(email) {
  const url = (a) => `${AUTH}/identitytoolkit.googleapis.com/v1/accounts:${a}?key=emulador`;
  const cuenta = { email, password: 'clave-de-laboratorio-1', returnSecureToken: true };
  let r = await fetch(url('signUp'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuenta) });
  if (r.status === 400) r = await fetch(url('signInWithPassword'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuenta) });
  if (!r.ok) throw new Error(`emulador de Firebase: ${r.status} ${await r.text()}`);
  return (await r.json()).idToken;
}

const sql = (consulta) => execFileSync('docker', ['compose', '-p', PROYECTO, 'exec', '-T', 'db', 'psql', '-U', 'tefiis', '-d', 'tefiis', '-At', '-F', '|', '-c', consulta], { encoding: 'utf8' }).trim();
const guardar = (nombre, datos) => fs.writeFileSync(path.join(SALIDA, `${nombre}-resultado.json`), `${JSON.stringify(datos, null, 2)}\n`);
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const correoEst = (i) => `estudiante-${String(i).padStart(3, '0')}@prueba.test`;

async function nuevoReclamo(email, descripcion, evidencias) {
  return pedir('POST', '/api/reclamos', sesion(email), { categoria: 'Matrícula', descripcion, ...(evidencias ? { evidencias } : {}) });
}

// ───────────────────────────── E3 ─────────────────────────────
async function e3() {
  const A = 'dueno-e3@prueba.test';
  const B = 'ajeno-e3@prueba.test';
  const marcaA = `SECRETO-DE-A-${Date.now()}`;
  const creado = await nuevoReclamo(A, `Reclamo de A con la marca ${marcaA}`);
  if (creado.estado !== 201) throw new Error(`no se pudo crear el reclamo de A: ${creado.estado} ${creado.texto}`);
  const id = creado.json.id;
  const tAdminEsc = await tokenAdmin('escritura@prueba.test');
  const tAdminLec = await tokenAdmin('lectura@prueba.test');
  const casos = [];
  const registrar = (n, ruta, actor, esperado, r, validar = null) => {
    const cumple = validar ? validar(r) : r.estado === esperado;
    const fuga = r.estado >= 400 && (r.texto.includes(marcaA) || r.texto.includes(A));
    casos.push({ n, ruta, actor, esperado: String(esperado), obtenido: r.estado, cumple, sinFuga: !fuga });
  };
  let n = 0;
  const tokensEst = { 'sin token': null, vencido: vencido(A), falsificado: sesion(A, { secreto: 'otro-secreto' }) };

  // Ruta de estudiante 1: GET /api/reclamos/mine/:id
  for (const [actor, t] of Object.entries(tokensEst)) registrar(++n, 'GET /api/reclamos/mine/:id', actor, 401, await pedir('GET', `/api/reclamos/mine/${id}`, t));
  registrar(++n, 'GET /api/reclamos/mine/:id', 'dueño', 200, await pedir('GET', `/api/reclamos/mine/${id}`, sesion(A)));
  registrar(++n, 'GET /api/reclamos/mine/:id', 'ajeno', 404, await pedir('GET', `/api/reclamos/mine/${id}`, sesion(B)));

  // Ruta de estudiante 2: POST /api/reclamos (el «ajeno» adjunta una evidencia de otro estudiante)
  const refPropia = almacenamientoDeEvidencias.referencia('prueba.png', B);
  const refDeA = almacenamientoDeEvidencias.referencia('prueba.png', A);
  for (const [actor, t] of Object.entries(tokensEst)) registrar(++n, 'POST /api/reclamos', actor, 401, await pedir('POST', '/api/reclamos', t, { categoria: 'Matrícula', descripcion: 'x'.repeat(20) }));
  registrar(++n, 'POST /api/reclamos', 'dueño (evidencia propia)', 201, await nuevoReclamo(B, `Reclamo de B ${Date.now()}`, [{ ref: refPropia, nombre: 'prueba.png' }]));
  registrar(++n, 'POST /api/reclamos', 'ajeno (evidencia de otro)', 403, await nuevoReclamo(B, `Intento de B ${Date.now()}`, [{ ref: refDeA, nombre: 'prueba.png' }]));

  // Rutas de admin: PATCH, PUT cursos-resueltos y POST responder
  const rutasAdmin = [
    ['PATCH /api/admin/reclamos/:id', 'PATCH', `/api/admin/reclamos/${id}`, { estado: 'EN_REVISION' }],
    ['PUT /api/admin/reclamos/:id/cursos-resueltos', 'PUT', `/api/admin/reclamos/${id}/cursos-resueltos`, { matricular: [], desmatricular: [] }],
    ['POST /api/admin/reclamos/:id/responder', 'POST', `/api/admin/reclamos/${id}/responder`, { respuesta: 'Respuesta de prueba' }],
  ];
  const actoresAdmin = [
    ['sin token', null, 401], ['vencido', vencido('escritura@prueba.test'), 401], ['falsificado', 'no-es-un-token', 401],
    ['solo lectura', tAdminLec, 403],
  ];
  for (const [nombre, metodo, ruta, cuerpo] of rutasAdmin) {
    for (const [actor, t, esperado] of actoresAdmin) registrar(++n, nombre, actor, esperado, await pedir(metodo, ruta, t, cuerpo));
    // La cuenta de escritura no debe ser rechazada por autorización (ni 401 ni 403).
    registrar(++n, nombre, 'escritura', 'ni 401 ni 403', await pedir(metodo, ruta, tAdminEsc, cuerpo), (r) => r.estado !== 401 && r.estado !== 403);
  }

  // El correo que decide de quién es el reclamo sale del token, no del cuerpo.
  const intento = await pedir('POST', '/api/reclamos', sesion(B), { categoria: 'Matrícula', descripcion: `Cuerpo con otro correo ${Date.now()}`, email: A, correo: A });
  const dueno = intento.json?.id ? sql(`select email from reclamos where id='${intento.json.id}'`) : '(sin reclamo)';
  casos.push({ n: ++n, ruta: 'POST /api/reclamos', actor: 'cuerpo con otro correo', esperado: `201 y reclamo a nombre de ${B}`, obtenido: `${intento.estado}, a nombre de ${dueno}`, cumple: intento.estado === 201 && dueno === B, sinFuga: true });

  const resumen = { total: casos.length, cumplen: casos.filter((c) => c.cumple).length, sinFuga: casos.filter((c) => c.sinFuga).length, casos };
  guardar('e3', resumen);
  console.log(`E3: ${resumen.cumplen}/${resumen.total} casos con el código esperado; ${resumen.sinFuga}/${resumen.total} sin campos ajenos`);
  for (const c of casos.filter((x) => !x.cumple || !x.sinFuga)) console.log('  FALLA', JSON.stringify(c));
}

// ───────────────────────────── E6 ─────────────────────────────
async function e6() {
  const tEsc = await tokenAdmin('escritura@prueba.test');
  const ids = [];
  for (let i = 1; i <= 30; i += 1) {
    const r = await nuevoReclamo(`decide-e6-${String(i).padStart(2, '0')}@prueba.test`, `Reclamo E6 número ${i} ${Date.now()}`);
    if (r.estado !== 201) throw new Error(`reclamo ${i}: ${r.estado} ${r.texto}`);
    ids.push(r.json.id);
  }
  const antes = sql(`select count(*) from activity_log`);
  const inicio = sql(`select now()`);
  const estados = ['EN_REVISION', 'ACEPTADO', 'ACEPTADO_PARCIALMENTE', 'RECHAZADO'];
  const resultados = { estado: [], cursos: [], respuesta: [] };
  for (let i = 0; i < 30; i += 1) {
    // El cuerpo intenta imponer otro autor: el registro tiene que usar el del token.
    resultados.estado.push((await pedir('PATCH', `/api/admin/reclamos/${ids[i]}`, tEsc, { estado: estados[i % 4], actor_email: 'impostor@prueba.test', admin: 'impostor@prueba.test' })).estado);
    resultados.cursos.push((await pedir('PUT', `/api/admin/reclamos/${ids[i]}/cursos-resueltos`, tEsc, { matricular: i % 2 ? [{ codigo: 'SW708', seccion: 'U', nombre: 'Arquitectura' }] : [], desmatricular: i % 2 ? [] : [{ codigo: 'SW709', seccion: 'U', nombre: 'Otro' }], admin: 'impostor@prueba.test' })).estado);
    resultados.respuesta.push((await pedir('POST', `/api/admin/reclamos/${ids[i]}/responder`, tEsc, { respuesta: `Respuesta ${i + 1}`, actor_email: 'impostor@prueba.test' })).estado);
  }
  await pausa(3000); // logActividad no se espera: se deja asentar
  const filas = sql(`select accion, actor_email, count(*), count(created_at) from activity_log where actor_type='admin' and created_at >= '${inicio}' group by accion, actor_email order by accion`);
  const porId = sql(`select detalle->>'caseId' from activity_log where actor_type='admin' and created_at >= '${inicio}' and accion in ('reclamo_actualizado') `).split('\n').filter(Boolean);
  const cursosGuardados = sql(`select count(*) from reclamos where id in (${ids.map((x) => `'${x}'`).join(',')}) and cursos_resueltos is not null and jsonb_array_length(cursos_resueltos->'historial') >= 1`);
  const historialAutores = sql(`select distinct cursos_resueltos->>'actualizadoPor' from reclamos where id in (${ids.map((x) => `'${x}'`).join(',')})`);
  const resumen = { ids, respuestasHttp: Object.fromEntries(Object.entries(resultados).map(([k, v]) => [k, v.reduce((a, c) => ({ ...a, [c]: (a[c] || 0) + 1 }), {})])),
    filasDeActividad: filas.split('\n'), actividadAntes: antes, cursosConHistorial: cursosGuardados, autoresEnHistorial: historialAutores.split('\n'), reclamosConCambioDeEstadoRegistrado: porId.length };
  guardar('e6', resumen);
  console.log(JSON.stringify(resumen, null, 2));
}

// ───────────────────────────── E1 ─────────────────────────────
async function e1() {
  const RONDAS = 3;
  const todos = [];
  for (let ronda = 1; ronda <= RONDAS; ronda += 1) {
    const marca = `E1-ronda${ronda}-${Date.now()}`;
    const envios = [];
    for (let i = 1; i <= 200; i += 1) {
      const email = correoEst(i + (ronda - 1) * 200);
      const descripcion = `Reclamo de cierre de plazo ${marca} estudiante ${i}`;
      envios.push({ email, descripcion, doble: i <= 20 });
    }
    const t0 = Date.now();
    const llamadas = envios.flatMap((e) => (e.doble ? [e, e] : [e]).map((x, k) => nuevoReclamo(x.email, x.descripcion).then((r) => ({ ...x, copia: k, estado: r.estado, id: r.json?.id ?? null, codigo: r.json?.codigo ?? null }))));
    const res = await Promise.all(llamadas);
    todos.push(...res.map((x) => ({ ronda, ...x })));
    console.log(`ronda ${ronda}: ${res.length} peticiones en ${Date.now() - t0} ms`);
  }
  const porEstado = todos.reduce((a, x) => ({ ...a, [x.estado]: (a[x.estado] || 0) + 1 }), {});
  const conNumero = todos.filter((x) => x.id);
  const numeros = conNumero.map((x) => x.id);
  const unicos = [...new Set(numeros)];
  const enTabla = new Set(sql(`select id from reclamos where id in (${unicos.map((x) => `'${x}'`).join(',')})`).split('\n').filter(Boolean));
  const perdidos = unicos.filter((x) => !enTabla.has(x));
  const dupSql = sql(`select email, descripcion, count(*) from reclamos where descripcion like 'Reclamo de cierre de plazo E1-ronda%' group by 1,2 having count(*)>1`);
  const repetidosRecibidos = numeros.length - unicos.length; // un reenvío devuelve el número ya asignado: eso es esperado
  const enviosDobles = todos.filter((x) => x.doble);
  const resumen = {
    peticiones: todos.length, porEstado, cinco_xx: todos.filter((x) => x.estado >= 500).length, nueves503: todos.filter((x) => x.estado === 503).length,
    numerosRecibidos: numeros.length, numerosUnicos: unicos.length, perdidos: perdidos.length,
    numerosRepetidosEntreEstudiantesDistintos: (() => { const por = new Map(); for (const x of conNumero) { const s = por.get(x.id) || new Set(); s.add(x.email); por.set(x.id, s); } return [...por.values()].filter((s) => s.size > 1).length; })(),
    duplicadosPorReenvioEnTabla: dupSql ? dupSql.split('\n') : [],
    reenviosSimultaneos: enviosDobles.length / 2, repetidosRecibidos,
    filasEnTablaDeLaCampana: Number(sql(`select count(*) from reclamos where descripcion like 'Reclamo de cierre de plazo E1-ronda%'`)),
  };
  guardar('e1', resumen);
  console.log(JSON.stringify(resumen, null, 2));
}


// ───────────────────────────── E5: la respuesta no queda en el historial si el correo no salió ─────────────────────────────
async function e5h() {
  const tEsc = await tokenAdmin('escritura@prueba.test');
  const r = await nuevoReclamo(`e5-historial-${Date.now()}@prueba.test`, `Reclamo para la prueba del historial ${Date.now()}`);
  const id = r.json.id;
  const resp = await pedir('POST', `/api/admin/reclamos/${id}/responder`, tEsc, { respuesta: 'Respuesta con los tres proveedores caídos' });
  await pausa(1000);
  const filas = Number(sql(`select count(*) from respuestas_reclamo where reclamo_id='${id}'`));
  const resumen = { reclamo: id, brevoModo: process.env.BREVO_MODO, estadoHttp: resp.estado, respuestasEnElHistorial: filas };
  guardar('e5-historial', resumen);
  console.log(JSON.stringify(resumen));
}

const campana = process.argv[2];
const mapa = { e1, e3, e6, e5h };
if (!mapa[campana]) { console.error('Uso: node pruebas/campanas.mjs e1|e3|e6'); process.exit(2); }
await mapa[campana]();
