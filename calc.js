// calc.js — Toda la matemática del coeficiente de Pearson

function calcularCorrelacion(xs, ys) {
  const n = xs.length;

  // Sumatoria de xy, x², y²
  const sumXY = xs.reduce((acc, x, i) => acc + x * ys[i], 0);
  const sumX2 = xs.reduce((acc, x) => acc + x * x, 0);
  const sumY2 = ys.reduce((acc, y) => acc + y * y, 0);
  const sumX  = xs.reduce((acc, x) => acc + x, 0);
  const sumY  = ys.reduce((acc, y) => acc + y, 0);

  // Medias
  const mx = sumX / n;
  const my = sumY / n;

  // Covarianza y desviaciones estándar
  const sxy = sumXY / n - mx * my;
  const sx  = Math.sqrt(sumX2 / n - mx * mx);
  const sy  = Math.sqrt(sumY2 / n - my * my);

  // Coeficiente de correlación
  const r = sxy / (sx * sy);

  return { n, sumX, sumY, sumXY, sumX2, sumY2, mx, my, sxy, sx, sy, r };
}

function tipoDeCorrelacion(r) {
  const abs = Math.abs(r);
  const signo = r >= 0 ? "Positiva" : "Negativa";
  if (abs >= 0.9) return `Correlación ${signo} Muy Fuerte`;
  if (abs >= 0.7) return `Correlación ${signo} Fuerte`;
  if (abs >= 0.5) return `Correlación ${signo} Moderada`;
  if (abs >= 0.3) return `Correlación ${signo} Débil`;
  return `Correlación ${signo} Muy Débil`;
}
