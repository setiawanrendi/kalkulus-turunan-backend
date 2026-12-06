// Simple symbolic differentiator for polynomial functions of x.
// Supported format: terms like "3x^2", "x", "5" separated by + / -.
// Examples: "x^2", "3x^2 + 5x + 1", "x^3 - 2x + 7"

function parseFunction(input) {
  const str = String(input)
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/\*/g, '');

  if (str === '') {
    return [];
  }

  const rawTerms = str.match(/[+-]?[^+-]+/g) ?? [];
  const terms = [];

  for (const raw of rawTerms) {
    const sign = raw.startsWith('-') ? -1 : 1;
    const body = raw.replace(/^[+-]/, '');

    const xMatch = body.match(/^(\d*\.?\d*)?x(?:\^(\d+))?$/);
    if (xMatch) {
      const coeffStr = xMatch[1] ?? '';
      const coeff = coeffStr === '' ? 1 : parseFloat(coeffStr);
      const power = xMatch[2] ? parseInt(xMatch[2], 10) : 1;
      terms.push({ coeff: sign * coeff, power });
      continue;
    }

    const constMatch = body.match(/^(\d*\.?\d+)$/);
    if (constMatch) {
      terms.push({ coeff: sign * parseFloat(constMatch[1]), power: 0 });
    }
  }

  return terms;
}

function differentiate(terms) {
  const derivative = [];
  for (const term of terms) {
    // Turunan konstanta adalah 0
    if (term.power <= 0) continue;
    // d/dx (c * x^n) = c * n * x^(n-1)
    derivative.push({ coeff: term.coeff * term.power, power: term.power - 1 });
  }
  return derivative;
}

function renderPolynomial(terms) {
  const filtered = terms.filter((t) => t.coeff !== 0);
  if (filtered.length === 0) return '0';

  const sorted = [...filtered].sort((a, b) => b.power - a.power);
  let result = '';
  let first = true;

  for (const t of sorted) {
    const absCoeff = Math.abs(t.coeff);
    const isOne = absCoeff === 1;
    const termStr =
      t.power === 0
        ? absCoeff.toString()
        : `${isOne ? '' : absCoeff.toString()}${t.power === 1 ? 'x' : `x^${t.power}`}`;

    const signStr = t.coeff < 0 ? ' - ' : first ? '' : ' + ';
    result += `${signStr}${termStr}`;
    first = false;
  }

  return result;
}

function differentiateFunction(input) {
  const functionStr = String(input).trim();
  const terms = parseFunction(functionStr);
  const derivative = differentiate(terms);
  const derivativeString = renderPolynomial(derivative);

  return {
    function: functionStr,
    derivative: derivativeString,
  };
}

module.exports = {
  differentiate: differentiateFunction,
};
