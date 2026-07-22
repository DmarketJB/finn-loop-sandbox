import test from "node:test";
import assert from "node:assert/strict";

import { esAsinValido, normalizarAsin, clasificarAsins } from "../src/asin.js";

test("acepta un ASIN bien formado", () => {
  assert.equal(esAsinValido("B08N5WRWNW"), true);
});

test("rechaza cadenas que no son ASIN", () => {
  assert.equal(esAsinValido("12345"), false);
  assert.equal(esAsinValido("B08N5WRWN"), false);
  assert.equal(esAsinValido(""), false);
  assert.equal(esAsinValido(null), false);
});

test("normaliza mayusculas y espacios", () => {
  assert.equal(normalizarAsin("  b08n5wrwnw  "), "B08N5WRWNW");
});

test("normalizarAsin devuelve null ante entrada invalida", () => {
  assert.equal(normalizarAsin("no-es-un-asin"), null);
});

test("clasifica separando validos de invalidos y quitando duplicados", () => {
  const { validos, invalidos } = clasificarAsins([
    "B08N5WRWNW",
    "b08n5wrwnw",
    "roto",
    "B07XJ8C8F5",
  ]);

  assert.deepEqual(validos, ["B08N5WRWNW", "B07XJ8C8F5"]);
  assert.deepEqual(invalidos, ["roto"]);
});
