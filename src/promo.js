export function appliquerCodePromo(montant, code) {
  if (typeof montant !== "number" || montant < 0 || Number.isNaN(montant)) {
    throw new TypeError("Montant invalide");
  } else if (code == "BIENVENUE10") {
    return montant * 0.9;
  } else if (code == "MOINS5") {
    return Math.max(0, montant - 5)
  } else {
    throw new Error('Code promo invalide')
  }
}