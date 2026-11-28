index.js

function macOzeti(/* kodlar buraya */) {
  /* kodlar buraya */
  const macOzeti = (evSahibiTakim, deplasmanTakimi) => {
    let sonuc = [];
    let evSahibiToplam = 0;
    let deplasmanToplam = 0;

    for (let i = 1; i <= 4; i++) {
        let evSahibiSkor = Math.floor(Math.random() * 15) + 12;
        let deplasmanSkor = Math.floor(Math.random() * 15) + 12;

        evSahibiToplam += evSahibiSkor;
        deplasmanToplam += deplasmanSkor;

        sonuc.push(
            `${i}. Periyot: ${evSahibiTakim} ${evSahibiToplam} - ${deplasmanTakimi} ${deplasmanToplam}`
        );
    }

    if (evSahibiToplam > deplasmanToplam) {
        sonuc.push(
            `Maç Sonucu: ${evSahibiTakim} ${evSahibiToplam} - ${deplasmanToplam} kazandı`
        );
    } else if (evSahibiToplam < deplasmanToplam) {
        sonuc.push(
            `Maç Sonucu: ${evSahibiTakim} ${evSahibiToplam} - ${deplasmanToplam} kaybetti`
        );
    } else {
        sonuc.push(
            `Maç ${evSahibiToplam} - ${deplasmanToplam} ile uzatmalara gitti`
        );
    }

    return sonuc;
};

  console.log(macOzeti("Real Madrid", "Barcelona"));

}
