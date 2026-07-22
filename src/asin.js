// Utilidades de ASIN de Amazon. Codigo deliberadamente pequeno: existe para dar
// al builder de Finn-loop algo real que modificar y al CI algo real que ejecutar.

const PATRON_ASIN = /^B0[A-Z0-9]{8}$/;

/**
 * Comprueba si una cadena tiene el formato de un ASIN de Amazon.
 * Solo valida formato: no consulta el catalogo ni verifica que exista.
 */
export function esAsinValido(valor) {
  if (typeof valor !== "string") return false;
  return PATRON_ASIN.test(valor.trim().toUpperCase());
}

/**
 * Normaliza un ASIN a su forma canonica (mayusculas, sin espacios).
 * Devuelve null si el valor no es un ASIN valido.
 */
export function normalizarAsin(valor) {
  if (typeof valor !== "string") return null;
  const candidato = valor.trim().toUpperCase();
  return PATRON_ASIN.test(candidato) ? candidato : null;
}

/**
 * Separa una lista de valores en ASINs validos e invalidos, eliminando
 * duplicados entre los validos y preservando el orden de primera aparicion.
 */
export function clasificarAsins(valores) {
  const validos = [];
  const invalidos = [];
  const vistos = new Set();

  for (const valor of valores) {
    const normalizado = normalizarAsin(valor);
    if (normalizado === null) {
      invalidos.push(valor);
      continue;
    }
    if (vistos.has(normalizado)) continue;
    vistos.add(normalizado);
    validos.push(normalizado);
  }

  return { validos, invalidos };
}

// Marca temporal del smoke test de instalacion.
