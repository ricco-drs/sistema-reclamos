// Casos borde del control de dependencias (Lab14, #99).
//
// Son pruebas de caracterización: fijan lo que hace hoy `npm run arch:check`, con la configuración
// del proyecto, ante imports que no habíamos probado. No juzgan si está bien. Si una de estas
// pruebas cambia su valor esperado, cambió el comportamiento del control. Las pruebas base del
// ítem A de docs/deuda.md están en arquitectura-base.test.js (#98).
// Al final se comprueban por separado las rutas que deben rechazarse cuando se respeta exports.
//
// Cada caso es un archivo de un backend de prueba que armamos en una carpeta temporal dentro de
// sistema-reclamos/, para que los paquetes se resuelvan desde su node_modules como en el proyecto.
// dependency-cruiser corre una sola vez sobre esa carpeta, con el mismo comando que arch:check.
import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const PROYECTO = fileURLToPath(new URL('../..', import.meta.url));
const DEPCRUISE = path.join(PROYECTO, 'node_modules/dependency-cruiser/bin/dependency-cruiser.mjs');
const CONFIG = path.join(PROYECTO, '.dependency-cruiser.cjs');

const manifiesto = (name, dependencies, devDependencies = {}) =>
  JSON.stringify({ name, private: true, version: '0.0.0', type: 'module', exports: './index.js', dependencies, devDependencies });

// Dos módulos con su propio package.json, como los workspaces del backend:
// demo declara firebase-admin y express; sinfb declara express y tiene multer solo en devDependencies.
const ARCHIVOS = {
  'package.json': JSON.stringify({ name: 'backend-de-prueba', private: true, type: 'module' }),
  'backend/server.js': "import { x } from '@tefiis/demo';\nexport { x };\n",
  'backend/modulos/demo/package.json': manifiesto('@tefiis/demo', { 'firebase-admin': '*', express: '*' }),
  'backend/modulos/demo/index.js': 'export const x = 1;\n',
  'backend/modulos/demo/presentacion/firebase.js': "import { initializeApp } from 'firebase-admin/app';\nexport { initializeApp };\n",
  'backend/modulos/demo/dominio/supabase.js': "import { createClient } from '@supabase/supabase-js';\nexport { createClient };\n",
  'backend/modulos/demo/dominio/identificador.js': "import { randomUUID } from 'node:crypto';\nexport { randomUUID };\n",
  'backend/modulos/demo/dominio/dinamico.js': "export const cargar = () => import('express');\n",
  'backend/modulos/demo/dominio/require.js':
    "import { createRequire } from 'node:module';\nconst require = createRequire(import.meta.url);\nexport const express = require('express');\n",
  'backend/modulos/demo/dominio/reexporta.js': "export { Router } from 'express';\n",
  'backend/modulos/demo/dominio/interno.js': "import 'firebase-admin/lib/app/index.js';\n",
  'backend/modulos/demo/dominio/privado.js': 'export const privado = 1;\n',
  'backend/modulos/sinfb/package.json': manifiesto('@tefiis/sinfb', { express: '*' }, { multer: '*' }),
  'backend/modulos/sinfb/index.js': 'export const y = 1;\n',
  'backend/modulos/sinfb/presentacion/limite.js': "import rateLimit from 'express-rate-limit';\nexport { rateLimit };\n",
  'backend/modulos/sinfb/presentacion/subidas.js': "import multer from 'multer';\nexport { multer };\n",
  'backend/modulos/sinfb/presentacion/otro-modulo.js': "import '@tefiis/demo/dominio/privado.js';\n",
};

let raiz;
let salida;

before(() => {
  raiz = fs.mkdtempSync(path.join(PROYECTO, '.tmp-caracterizacion-bordes-'));
  for (const [ruta, contenido] of Object.entries(ARCHIVOS)) {
    fs.mkdirSync(path.dirname(path.join(raiz, ruta)), { recursive: true });
    fs.writeFileSync(path.join(raiz, ruta), contenido);
  }
  // Como hace npm con los workspaces: node_modules/@tefiis/demo apunta a la carpeta del módulo.
  fs.mkdirSync(path.join(raiz, 'node_modules/@tefiis'), { recursive: true });
  fs.symlinkSync(path.join(raiz, 'backend/modulos/demo'), path.join(raiz, 'node_modules/@tefiis/demo'), 'junction');

  const r = spawnSync(process.execPath, [DEPCRUISE, 'backend', '--config', CONFIG, '--output-type', 'json'], {
    cwd: raiz,
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  });
  assert.ok(r.stdout, `dependency-cruiser no devolvió nada: ${r.stderr}`);
  salida = JSON.parse(r.stdout);
});

after(() => {
  if (raiz) fs.rmSync(raiz, { recursive: true, force: true });
});

/**
 * Reglas que el control marca para un archivo del backend de prueba, con su severidad, sin repetir
 * y en orden. La severidad cuenta: con `error` arch:check queda en rojo; con `warn`, en verde.
 */
function reglas(archivo) {
  assert.ok(
    salida.modules.some((m) => m.source === archivo),
    `dependency-cruiser no revisó ${archivo}: la prueba pasaría sin probar nada`,
  );
  const marcas = salida.summary.violations
    .filter((v) => v.from === archivo)
    .map((v) => `${v.rule.name} (${v.rule.severity})`);
  return [...new Set(marcas)].sort();
}

describe('casos borde de dominio-sin-paquetes y paquetes-declarados', () => {
  it('un subpaquete declarado, en presentación, no se marca', () => {
    assert.deepEqual(reglas('backend/modulos/demo/presentacion/firebase.js'), []);
  });

  it('un paquete raíz que el módulo no declara se marca por paquetes-declarados', () => {
    assert.deepEqual(reglas('backend/modulos/sinfb/presentacion/limite.js'), ['paquetes-declarados (error)']);
  });

  it('un paquete declarado solo en devDependencies cuenta como declarado', () => {
    assert.deepEqual(reglas('backend/modulos/sinfb/presentacion/subidas.js'), []);
  });

  it('un paquete con scope, sin declarar, en el dominio se marca por las dos reglas', () => {
    assert.deepEqual(reglas('backend/modulos/demo/dominio/supabase.js'), ['dominio-sin-paquetes (error)', 'paquetes-declarados (error)']);
  });

  it('el dominio puede usar los módulos de Node', () => {
    assert.deepEqual(reglas('backend/modulos/demo/dominio/identificador.js'), []);
  });

  it('import() dinámico, require y export from en el dominio se marcan igual que un import', () => {
    assert.deepEqual(reglas('backend/modulos/demo/dominio/dinamico.js'), ['dominio-sin-paquetes (error)']);
    assert.deepEqual(reglas('backend/modulos/demo/dominio/require.js'), ['dominio-sin-paquetes (error)']);
    assert.deepEqual(reglas('backend/modulos/demo/dominio/reexporta.js'), ['dominio-sin-paquetes (error)']);
  });
});

describe('la entrada pública de un módulo, importada por su nombre de paquete', () => {
  it('server.js puede importar @tefiis/demo', () => {
    assert.deepEqual(reglas('backend/server.js'), []);
  });
});

describe('rutas internas que el paquete no exporta', () => {
  it('rechaza una ruta interna de un paquete de npm desde el dominio', () => {
    assert.deepEqual(reglas('backend/modulos/demo/dominio/interno.js'), ['sin-resolver (error)']);
  });

  it('rechaza el acceso a una ruta privada de otro módulo', () => {
    assert.deepEqual(reglas('backend/modulos/sinfb/presentacion/otro-modulo.js'), ['sin-resolver (error)']);
  });
});
