// node --test tests/contingencia/config.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { COLONIAS_CON_AJUSTE, COLONIAS_DIRECTAS } from '../../src/config/contingencia/colonias.ts';
import { CIFRAS, DIAGRAMA, FAMILIAS_DIRECTAS } from '../../src/config/contingencia/index.ts';
import { llevaFranja, URL_WHATSAPP_PIPAS } from '../../src/config/contingencia/enlaces.ts';
import { buscarColonias, COLONIAS, contarPorTipo, normalizar } from '../../src/utils/contingencia.ts';

const nombres = (consulta, tipo) => buscarColonias(consulta, tipo).map((c) => c.nombre);

test('77 colonias directas que suman las 53,590 familias publicadas', () => {
  assert.equal(COLONIAS_DIRECTAS.length, 77);
  assert.equal(FAMILIAS_DIRECTAS, 53590);
  assert.deepEqual(CIFRAS.slice(0, 3).map((c) => c.valor), ['53,590', '77', '232']);
});

test('232 colonias con ajuste, con los conteos de cada lámina', () => {
  assert.equal(COLONIAS_CON_AJUSTE.length, 232);
  assert.deepEqual(['presion', 'menos1', 'menos2', 'menos3', 'nocturna'].map(contarPorTipo), [37, 21, 139, 19, 16]);
});

test('los días por contingencia cuadran con el resumen publicado', () => {
  const total = (d) => COLONIAS_CON_AJUSTE.filter((c) => c.diasContingencia === d).length;
  assert.deepEqual([1, 2, 3, 4, null].map(total), [11, 132, 32, 41, 16]);
});

test('la reducción de días corresponde al tipo de ajuste', () => {
  const minimo = { presion: 0, menos1: 1, menos2: 2, menos3: 3 };
  for (const c of COLONIAS_CON_AJUSTE) {
    if (c.ajuste === 'nocturna') {
      assert.equal(c.diasContingencia, null);
      continue;
    }
    const baja = c.diasNormal - c.diasContingencia;
    assert.ok(c.ajuste === 'menos3' ? baja >= 3 : baja === minimo[c.ajuste], c.nombre);
  }
});

test('sin nombres repetidos ni cortados', () => {
  assert.equal(new Set(COLONIAS.map((c) => c.id)).size, COLONIAS.length);
  assert.equal(new Set(COLONIAS.map((c) => c.nombre)).size, COLONIAS.length);
  for (const c of COLONIAS) assert.ok(!/…|\.\.\.| {2}/.test(c.nombre), c.nombre);
});

test('la búsqueda ignora acentos, mayúsculas y el orden del artículo', () => {
  assert.equal(normalizar('  Cármen,  El '), 'carmen el');
  assert.equal(nombres('el carmen')[0], 'CARMEN, EL');
  assert.equal(nombres('heroes puebla')[0], 'LOS HÉROES PUEBLA (FRACTO)');
  assert.equal(nombres('jardin')[0], 'JARDÍN');
  assert.ok(nombres('montana').includes('JARDINES DE LA MONTAÑA'));
  assert.deepEqual(nombres('colonia inexistente'), []);
});

test('la búsqueda respeta el filtro y sin texto devuelve todo', () => {
  assert.equal(buscarColonias('').length, 309);
  assert.equal(buscarColonias('', 'directa').length, 77);
  assert.ok(buscarColonias('san', 'nocturna').every((c) => c.tipo === 'nocturna'));
});

test('el enlace de WhatsApp es el mismo del código QR publicado', () => {
  assert.equal(
    URL_WHATSAPP_PIPAS,
    'https://wa.me/522221209154?text=Hola%2C%20quiero%20solicitar%20una%20pipa%20de%20agua',
  );
});

test('la franja va en todas las páginas menos Inicio y Contingencia hídrica', () => {
  for (const ruta of ['/', '/contingencia-hidrica', '/contingencia-hidrica/']) assert.equal(llevaFranja(ruta), false, ruta);
  for (const ruta of ['/contacto', '/tramites/constancia-no-adeudo', '/comites/etica/', '/no-existe']) assert.equal(llevaFranja(ruta), true, ruta);
});

test('en el diagrama las colonias con ajuste ceden agua y las directas la reciben', () => {
  assert.match(DIAGRAMA.ceden.lineas.join(' '), /232 colonias/);
  assert.match(DIAGRAMA.directas.titulo, /^77 colonias/);
  assert.match(DIAGRAMA.directas.lineas.join(' '), /53,590 familias/);
  assert.doesNotMatch(DIAGRAMA.directas.lineas.join(' '), /pipa/i);
});
