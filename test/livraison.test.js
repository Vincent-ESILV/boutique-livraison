describe('livraison express', () => {
  it('facture 9,90 € en express, quel que soit le montant', () => {
    expect(calculerFrais(30, true)).toBe(9.9)
    expect(calculerFrais(80, true)).toBe(9.9)
  })
})