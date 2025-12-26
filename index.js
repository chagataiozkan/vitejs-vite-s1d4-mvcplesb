function tutarHesapla(yardimYapanlar) {
  let letterCount = 0;
  let name;
  let letter;
  for (name of yardimYapanlar) {
    for (letter of name) {
      const compBlock = letter.toLowerCase();
      if (
        compBlock === 'a' ||
        compBlock === 'h' ||
        compBlock === 'm' ||
        compBlock === 'e' ||
        compBlock === 't'
      ) {
        letterCount++;
      }
    }
  }
  let totalMoneyRaised = Number(letterCount) * 1000;
  return totalMoneyRaised;
}

const yardimYapanlar = [];

module.exports = tutarHesapla;