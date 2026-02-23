const round = (value) => Math.round(value * 100) / 100;

export function computeTVA(amount) {
  return round(amount * 0.2);
}

export function computeURSSAF(amount) {
  return round(amount * 0.22);
}

export function computeIncomeTax(amount) {
  return round(amount * 0.15);
}

export function computeNet(amount) {
  const net = amount - computeTVA(amount) - computeURSSAF(amount) - computeIncomeTax(amount);
  return round(net);
}

export function computeAll(amount) {
  return {
    tva: computeTVA(amount),
    urssaf: computeURSSAF(amount),
    incomeTax: computeIncomeTax(amount),
    net: computeNet(amount)
  };
}
