// Pruebas de caracterización de las reglas de dependencias (Lab14, #98). Fijan lo que hace hoy
// Dependency Cruiser con .dependency-cruiser.cjs, antes de corregir el ítem A de docs/deuda.md.
//
// Cada caso arma un proyecto temporal con un módulo y paquetes de npm de mentira, copia la
// configuración real y ejecuta la herramienta sobre él. No usa el código del backend ni levanta la API.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const CONFIG = '.dependency-cruiser.cjs';
const DEPCRUISE = path.join(RAIZ, 'node_modules', 'dependency-cruiser', 'bin', 'dependency-cruiser.mjs');
const MODULO = 'backend/modulos/muestra';

function paqueteFalso(nombre) {
  return {
    [`node_modules/${nombre}/package.json`]: JSON.stringify({ name: nombre, version: '1.0.0', main: 'index.js' }),
    [`node_modules/${nombre}/index.js`]: 'module.exports = {};\n',
  };
}

// El módulo declara express en su package.json; cors está instalado pero no declarado.
function revisar(t, archivos) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'arquitectura-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));

  const todos = {
    'package.json': JSON.stringify({ private: true, type: 'module' }),
    [`${MODULO}/package.json`]: JSON.stringify({ type: 'module', dependencies: { express: '1.0.0' } }),
    ...paqueteFalso('express'),
    ...paqueteFalso('cors'),
    ...archivos,
  };
  for (const [ruta, contenido] of Object.entries(todos)) {
    fs.mkdirSync(path.dirname(path.join(dir, ruta)), { recursive: true });
    fs.writeFileSync(path.join(dir, ruta), contenido);
  }
  fs.copyFileSync(path.join(RAIZ, CONFIG), path.join(dir, CONFIG));

  const ejecutar = (formato) => spawnSync(
    process.execPath,
    [DEPCRUISE, 'backend', '--config', CONFIG, '--output-type', formato],
    { cwd: dir, encoding: 'utf8' },
  );
  const json = ejecutar('json');
  assert.equal(json.status, 0, json.stderr);
  const { modules, summary } = JSON.parse(json.stdout);

  return {
    // El mismo formato que usa `npm run arch:check`: sale con error si alguna regla se incumple.
    codigoDeSalida: ejecutar('err').status,
    violaciones: summary.violations
      .map((v) => ({ regla: v.rule.name, desde: v.from, hacia: v.to }))
      .sort((a, b) => a.regla.localeCompare(b.regla)),
    // Lo que la herramienta vio importar desde un archivo, para que un caso en verde no sea vacío.
    importsDe: (archivo) => modules.find((m) => m.source === archivo)?.dependencies.map((d) => d.module),
  };
}

test('permite que el dominio importe otro archivo del mismo dominio', (t) => {
  const resultado = revisar(t, {
    [`${MODULO}/dominio/regla.js`]: "import { limite } from './limite.js';\nexport default limite;\n",
    [`${MODULO}/dominio/limite.js`]: 'export const limite = 3;\n',
  });

  assert.deepEqual(resultado.importsDe(`${MODULO}/dominio/regla.js`), ['./limite.js']);
  assert.deepEqual(resultado.violaciones, []);
  assert.equal(resultado.codigoDeSalida, 0);
});

test('permite que la presentación importe un paquete que su módulo declara', (t) => {
  const resultado = revisar(t, {
    [`${MODULO}/presentacion/rutas.js`]: "import express from 'express';\nexport default express;\n",
  });

  assert.deepEqual(resultado.importsDe(`${MODULO}/presentacion/rutas.js`), ['express']);
  assert.deepEqual(resultado.violaciones, []);
  assert.equal(resultado.codigoDeSalida, 0);
});

test('rechaza un paquete raíz de npm dentro del dominio', (t) => {
  const resultado = revisar(t, {
    [`${MODULO}/dominio/regla.js`]: "import express from 'express';\nexport default express;\n",
  });

  assert.deepEqual(resultado.violaciones, [{
    regla: 'dominio-sin-paquetes',
    desde: `${MODULO}/dominio/regla.js`,
    hacia: 'node_modules/express/index.js',
  }]);
  assert.notEqual(resultado.codigoDeSalida, 0);
});

test('rechaza un paquete raíz que el módulo no declara', (t) => {
  const resultado = revisar(t, {
    [`${MODULO}/presentacion/rutas.js`]: "import cors from 'cors';\nexport default cors;\n",
  });

  assert.deepEqual(resultado.violaciones, [{
    regla: 'paquetes-declarados',
    desde: `${MODULO}/presentacion/rutas.js`,
    hacia: 'node_modules/cors/index.js',
  }]);
  assert.notEqual(resultado.codigoDeSalida, 0);
});
